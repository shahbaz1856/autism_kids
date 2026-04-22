import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserRound, Video, Share2, Calendar, ChevronRight, 
  Star, Clock, ShieldCheck, Phone, MessageSquare,
  ArrowLeft, X, CheckCircle2, AlertCircle, Stethoscope,
  GraduationCap, Info, MapPin, Send, History, 
  Mic, MicOff, Camera as CameraIcon, CameraOff,
  LayoutDashboard, Activity, Terminal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";
import { useScreening } from "@/context/ScreeningContext";
import { useProfiles } from "@/context/ProfileContext";
import { useNavigate } from "react-router-dom";

type ViewState = "DIRECTORY" | "DETAIL" | "BOOKING" | "LOBBY" | "LIVE";

interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

interface Message {
  from: 'doctor' | 'me';
  text: string;
  time: string;
}

interface Expert {
  id: string;
  name: string;
  specialtyKey: string;
  experience: number;
  rating: number;
  satisfaction: number;
  verified: boolean;
  hospitalKey: string;
  image: string;
  price: string;
  availability: string[];
  bio: string;
  education: string;
  reviews: Review[];
  online: boolean;
  videoConsultation: boolean;
}



const EXPERTS: Expert[] = [
  {
    id: "1",
    name: "Dr. Sarah Ahmed",
    specialtyKey: "doctor_connect.specialties.dev",
    experience: 12,
    rating: 4.9,
    satisfaction: 99,
    verified: true,
    hospitalKey: "doctor_connect.hospitals.aga_khan",
    videoConsultation: true,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    price: "Rs. 2,500",
    online: true,
    availability: ["10:00 AM", "11:30 AM", "2:00 PM"],
    education: "MBBS, MD (Pediatrics), PhD in Child Development",
    bio: "Specializing in early intervention and neurodevelopmental assessments for over a decade. Dr. Sarah is known for her gentle approach with children and detailed family counseling.",
    reviews: [
      { id: "r1", user: "Maria J.", rating: 5, comment: "Extremely helpful and patient. She explained everything clearly.", date: "2 days ago" },
      { id: "r2", user: "Ahmed K.", rating: 4, comment: "Professional and knowledgeable. Highly recommended.", date: "1 week ago" }
    ]
  },
  {
    id: "2",
    name: "Zainab Khan",
    specialtyKey: "doctor_connect.specialties.speech",
    experience: 8,
    rating: 4.8,
    satisfaction: 96,
    verified: true,
    hospitalKey: "doctor_connect.hospitals.shifa",
    videoConsultation: true,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab",
    price: "Rs. 1,800",
    online: true,
    availability: ["09:00 AM", "01:00 PM", "04:30 PM"],
    education: "MS in Speech-Language Pathology, Certified Behavioral Analyst",
    bio: "Focusing on non-verbal communication strategies and speech delay interventions. Uses play-based therapy to keep children engaged and motivated.",
    reviews: [
      { id: "r3", user: "Farhan S.", rating: 5, comment: "My son loves his sessions with Ms. Zainab. Great progress!", date: "3 days ago" }
    ]
  },
  {
    id: "3",
    name: "Haris Mehmood",
    specialtyKey: "doctor_connect.specialties.aba",
    experience: 6,
    rating: 4.7,
    satisfaction: 94,
    verified: false,
    hospitalKey: "doctor_connect.hospitals.holy_family",
    videoConsultation: false,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Haris",
    price: "Rs. 2,000",
    online: false,
    availability: ["11:00 AM", "12:30 PM", "03:00 PM"],
    education: "BCBA (Board Certified Behavior Analyst)",
    bio: "Expert in Applied Behavior Analysis (ABA) with a focus on functional communication and positive behavior support in home environments.",
    reviews: [
      { id: "r4", user: "Sara L.", rating: 4, comment: "Very practical advice for daily routines.", date: "2 weeks ago" }
    ]
  },
  {
    id: "4",
    name: "Dr. Amir Qureshi",
    specialtyKey: "doctor_connect.specialties.occupational",
    experience: 10,
    rating: 4.9,
    satisfaction: 98,
    verified: true,
    hospitalKey: "doctor_connect.hospitals.indus",
    videoConsultation: true,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amir",
    price: "Rs. 2,200",
    online: true,
    availability: ["10:30 AM", "02:30 PM", "05:00 PM"],
    education: "DOT (Doctor of Occupational Therapy)",
    bio: "Specializing in sensory integration and fine motor development. Helps children navigate sensory sensitivities through tailored activities.",
    reviews: [
      { id: "r5", user: "Omar T.", rating: 5, comment: "Brilliant insights into sensory processing issues.", date: "1 month ago" }
    ]
  }
];


const DoctorConnectScreen = () => {
  const { t, isRTL } = useTranslation();
  const { result } = useScreening();
  const { activeProfile } = useProfiles();
  const navigate = useNavigate();
  
  const [view, setView] = useState<ViewState>("DIRECTORY");
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [activeTab, setActiveTab] = useState<"info" | "reviews" | "schedule">("info");
  const [showSuccess, setShowSuccess] = useState(false);
  const [callTime, setCallTime] = useState(0);
  const [activeSidebar, setActiveSidebar] = useState<"none" | "chat" | "stats">("none");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);


  useEffect(() => {
    let interval: any;
    if (view === "LIVE") {
      setCallTime(0);
      interval = setInterval(() => setCallTime(prev => prev + 1), 1000);
      
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      // Simulate doctor interactions
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages([{from: 'doctor', text: "Hello! I'm reviewing the screening results you shared.", time: now}]);
        }, 3000);
      }, 2000);

      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, {from: 'doctor', text: "Can you tell me more about the sensory sensitivities you've noticed lately?", time: now}]);
        }, 4000);
      }, 10000);
    }
    return () => {
      clearInterval(interval);
      if (view !== "LIVE") {
        setMessages([]);
        setCallTime(0);
      }
    };
  }, [view]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const renderLobby = () => (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white p-6 relative overflow-hidden">
      {/* Abstract Background Blur */}
      <div className="absolute top-[-10%] right-[-10%] h-[40%] w-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[30%] w-[30%] bg-accent/20 rounded-full blur-[100px]" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => setView("DIRECTORY")} className="rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Ready to join?</h2>
            <p className="text-xs text-white/40 font-medium">Internal video consultation with {selectedExpert?.name}</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[480px] aspect-video rounded-[3rem] bg-neutral-900 border-2 border-white/10 shadow-2xl overflow-hidden group">
            {isCamOn ? (
              <div className="h-full w-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                <UserRound className="h-24 w-24 text-white/5 animate-pulse" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                   <p className="text-xs font-black uppercase tracking-widest bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">Camera Preview Active</p>
                </div>
              </div>
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center gap-4">
                <div className="h-20 w-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <CameraOff className="h-8 w-8 text-red-500" />
                </div>
                <p className="text-sm font-bold text-white/40 italic">Camera is turned off</p>
              </div>
            )}

            {/* Micro Indicator */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <div className={`h-1.5 w-1.5 rounded-full ${isMicOn ? 'bg-severity-normal animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`} />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/60">{isMicOn ? 'Mic Active' : 'Mic Muted'}</span>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
             <button 
               onClick={() => setIsMicOn(!isMicOn)}
               className={`h-16 w-16 rounded-3xl flex items-center justify-center transition-all border-2 shadow-lg
                ${isMicOn ? 'bg-white/5 border-white/10 text-white' : 'bg-red-500 border-red-500 text-white shadow-red-500/20'}`}
             >
               {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
             </button>
             <button 
               onClick={() => setIsCamOn(!isCamOn)}
               className={`h-16 w-16 rounded-3xl flex items-center justify-center transition-all border-2 shadow-lg
                ${isCamOn ? 'bg-white/5 border-white/10 text-white' : 'bg-red-500 border-red-500 text-white shadow-red-500/20'}`}
             >
               {isCamOn ? <CameraIcon className="h-6 w-6" /> : <CameraOff className="h-6 w-6" />}
             </button>
          </div>
        </div>

        <div className="mt-auto pb-6 space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#4fb9af]" />
              <p className="text-xs font-medium text-white/80 italic">Secure, end-to-end encrypted session</p>
            </div>
          </div>
          <Button 
            onClick={() => setView("LIVE")}
            className="w-full h-16 rounded-[2rem] bg-[#4fb9af] hover:bg-[#4fb9af]/90 text-white font-black text-lg gap-2 shadow-xl shadow-teal-500/10"
          >
            Join Consultation <Video className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  if (!activeProfile) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <h2 className="mb-1 text-lg font-bold text-foreground">No Profile Selected</h2>
          <Button onClick={() => navigate("/profiles")} className="rounded-xl px-6 py-3 gradient-primary text-white">Go to Profiles</Button>
        </div>
      </ScreenLayout>
    );
  }

  // --- RENDERING SUB-VIEWS ---

  const renderDirectory = () => {
    const specialties = [
      { key: "all", label: "All", icon: "🏥" },
      { key: "doctor_connect.specialties.dev", label: t("doctor_connect.specialties.dev"), icon: "👶" },
      { key: "doctor_connect.specialties.speech", label: t("doctor_connect.specialties.speech"), icon: "🗣️" },
      { key: "doctor_connect.specialties.aba", label: t("doctor_connect.specialties.aba"), icon: "🧩" },
      { key: "doctor_connect.specialties.occupational", label: t("doctor_connect.specialties.occupational"), icon: "🛠️" },
    ];

    return (
      <div className="space-y-6">
        {/* Header with Stats */}
        <div className="rounded-[2.5rem] bg-gradient-to-br from-[#1a3a5f] to-[#2d5a8e] p-8 text-white shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Stethoscope className="h-24 w-24" />
          </div>
          <div className="relative z-10">
            <Badge className="bg-[#4fb9af] hover:bg-[#4fb9af] text-white border-0 px-3 py-1 mb-4 rounded-full font-bold">
              {EXPERTS.filter(e => e.online).length} {t("doctor_connect.experts_online") || "Specialists Online"}
            </Badge>
            <h2 className="text-3xl font-black tracking-tight leading-tight mb-2">Find & Book<br/>Top Specialists</h2>
            <p className="text-blue-100/80 text-sm max-w-[240px] font-medium italic">Verified experts for your child's developmental journey.</p>
          </div>
        </div>

        {/* Specialty Filter */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
          {specialties.map((s) => (
            <button
              key={s.key}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl whitespace-nowrap font-bold text-sm transition-all shadow-sm border
                ${s.key === 'all' ? 'bg-[#1a3a5f] text-white border-[#1a3a5f]' : 'bg-white text-muted-foreground border-border/50 hover:border-primary/50'}`}
            >
              <span>{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>

        <div className="space-y-5">
          {EXPERTS.map((expert) => (
            <motion.div 
              key={expert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group rounded-[2rem] bg-white p-5 border border-border/40 shadow-card hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
              onClick={() => { setSelectedExpert(expert); setView("DETAIL"); }}
            >
              <div className="flex gap-5">
                <div className="relative shrink-0">
                  <div className="h-24 w-24 rounded-3xl bg-secondary/30 overflow-hidden border border-border/20 shadow-inner">
                    <img src={expert.image} className="h-full w-full object-cover" />
                  </div>
                  {expert.online && (
                    <div className="absolute top-1 left-1 bg-severity-normal text-white text-[9px] font-black px-2 py-0.5 rounded-full border-2 border-white shadow-sm uppercase tracking-wider">
                      Live
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 py-1">
                  <div className="flex justify-between items-start mb-1">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <h3 className="font-black text-lg text-[#1a3a5f] truncate">{expert.name}</h3>
                        {expert.verified && (
                          <div className="shrink-0 bg-blue-50 text-blue-600 rounded-full p-0.5" title="Verified Expert">
                            <ShieldCheck className="h-4 w-4 fill-current text-blue-500 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm font-bold text-[#4fb9af] mb-1">{t(expert.specialtyKey)}</p>
                      <p className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5 line-clamp-1">
                        <MapPin className="h-3 w-3 shrink-0" /> {t(expert.hospitalKey)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-border/60 pt-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Experience</span>
                      <span className="text-sm font-black text-[#1a3a5f]">{t("doctor_connect.experience", { val: expert.experience })}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Satisfaction</span>
                      <span className="text-sm font-black text-[#4fb9af]">{t("doctor_connect.satisfaction", { val: expert.satisfaction })}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <Button 
                  className="flex-1 rounded-2xl h-12 font-bold text-sm bg-[#1a3a5f] hover:bg-[#1a3a5f]/90 text-white shadow-lg shadow-blue-900/10"
                  onClick={(e) => { e.stopPropagation(); setSelectedExpert(expert); setView("BOOKING"); }}
                >
                  <Video className="h-4 w-4 mr-2" /> {t("doctor_connect.book_online")}
                </Button>
                <Button 
                  variant="outline"
                  className="flex-1 rounded-2xl h-12 font-bold text-sm border-2 border-border/50 text-[#1a3a5f] hover:bg-secondary/30"
                  onClick={(e) => { e.stopPropagation(); setSelectedExpert(expert); setView("DETAIL"); }}
                >
                  {t("doctor_connect.clinic_visit")}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };


  const renderDetail = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setView("DIRECTORY")} className="rounded-full bg-secondary/50">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-lg font-bold">{t("doctor_connect.view_profile")}</h2>
      </div>

      <div className="flex flex-col items-center text-center px-4">
        <div className="relative mb-4">
          <div className="h-32 w-32 rounded-[2.5rem] bg-secondary/30 overflow-hidden border-4 border-white shadow-elevated">
            <img src={selectedExpert?.image} className="h-full w-full object-cover" />
          </div>
          {selectedExpert?.online && (
            <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-severity-normal text-white border-white border-2 px-3 py-0.5 rounded-full font-black text-[10px] uppercase">Online</Badge>
          )}
        </div>
        
        <div className="flex items-center gap-1.5 justify-center mb-1">
          <h3 className="text-2xl font-black text-[#1a3a5f]">{selectedExpert?.name}</h3>
          {selectedExpert?.verified && (
            <ShieldCheck className="h-5 w-5 text-blue-500 fill-current bg-white rounded-full" />
          )}
        </div>
        <p className="text-sm font-bold text-[#4fb9af] mb-4">{t(selectedExpert?.specialtyKey || '')}</p>
        
        <div className="grid grid-cols-3 gap-0 w-full bg-white rounded-[2rem] border border-border/50 shadow-sm overflow-hidden divide-x divide-border/30">
          <div className="py-4 text-center">
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Reviews</p>
            <div className="flex items-center justify-center gap-1">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <p className="font-black text-base text-[#1a3a5f]">{selectedExpert?.rating}</p>
            </div>
          </div>
          <div className="py-4 text-center">
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Exp</p>
            <p className="font-black text-base text-[#1a3a5f]">{selectedExpert?.experience}Y</p>
          </div>
          <div className="py-4 text-center">
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Satisfaction</p>
            <p className="font-black text-base text-[#4fb9af]">{selectedExpert?.satisfaction}%</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-1.5 rounded-2xl bg-secondary/30 gap-1 mt-6">
        {(["info", "reviews", "schedule"] as const).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${activeTab === tab ? 'bg-white shadow-md text-[#1a3a5f]' : 'text-muted-foreground'}`}
          >
            {t(`doctor_connect.tabs.${tab}`)}
          </button>
        ))}
      </div>

      <div className="mt-4 pb-24">
        {activeTab === "info" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="rounded-3xl bg-white p-5 border border-border/40 shadow-sm space-y-3">
              <h4 className="text-sm font-black text-[#1a3a5f] flex items-center gap-2">
                <div className="h-6 w-6 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Info className="h-3.5 w-3.5 text-blue-500" />
                </div>
                {t("doctor_connect.bio")}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed italic">"{selectedExpert?.bio}"</p>
            </div>
            
            <div className="rounded-3xl bg-white p-5 border border-border/40 shadow-sm space-y-3">
              <h4 className="text-sm font-black text-[#1a3a5f] flex items-center gap-2">
                <div className="h-6 w-6 rounded-lg bg-teal-50 flex items-center justify-center">
                  <GraduationCap className="h-3.5 w-3.5 text-[#4fb9af]" />
                </div>
                {t("doctor_connect.education")}
              </h4>
              <p className="text-xs text-muted-foreground font-medium">{selectedExpert?.education}</p>
            </div>

            <div className="rounded-3xl bg-white p-5 border border-border/40 shadow-sm space-y-3">
              <h4 className="text-sm font-black text-[#1a3a5f] flex items-center gap-2">
                <div className="h-6 w-6 rounded-lg bg-purple-50 flex items-center justify-center">
                  <MapPin className="h-3.5 w-3.5 text-purple-500" />
                </div>
                Hospital Affiliation
              </h4>
              <p className="text-xs text-muted-foreground font-bold">{t(selectedExpert?.hospitalKey || '')}</p>
            </div>
          </motion.div>
        )}


        {activeTab === "reviews" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {selectedExpert?.reviews.map(review => (
              <div key={review.id} className="p-4 rounded-2xl bg-card border border-border/30">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                      {review.user[0]}
                    </div>
                    <span className="text-xs font-bold">{review.user}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'text-accent fill-current' : 'text-muted-foreground/30'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic leading-tight">"{review.comment}"</p>
                <p className="text-[10px] text-muted-foreground mt-2 text-right opacity-60">{review.date}</p>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "schedule" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-[#1a3a5f] flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" /> Select Available Time
              </h4>
              <Badge variant="outline" className="text-[10px] uppercase font-bold text-muted-foreground/60">PKT (GMT+5)</Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {selectedExpert?.availability.map(slot => (
                <button 
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-4 rounded-3xl border-2 transition-all text-sm font-black text-center shadow-sm
                    ${selectedSlot === slot ? 'border-[#4fb9af] bg-[#4fb9af]/5 text-[#4fb9af]' : 'border-border/40 bg-white hover:border-primary/30'}`}
                >
                  {slot}
                </button>
              ))}
            </div>

            {selectedSlot && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-3xl bg-blue-50/50 border border-blue-100">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Appointment Summary</p>
                <p className="text-xs font-bold text-[#1a3a5f]">{selectedExpert?.name} • {selectedSlot}</p>
              </motion.div>
            )}

            <Button 
              className="w-full mt-4 h-16 rounded-[2rem] bg-[#1a3a5f] hover:bg-[#1a3a5f]/90 text-white font-black text-lg shadow-xl shadow-blue-900/10"
              onClick={() => { setShowSuccess(true); setTimeout(() => { setShowSuccess(false); setView("LOBBY"); }, 2000); }}
              disabled={!selectedSlot}
            >
              {showSuccess ? "Booking Confirmed!" : "Confirm Appointment"}
            </Button>
          </motion.div>
        )}

      </div>
    </div>
  );

  const renderLive = () => (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col font-sans overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <img src={selectedExpert?.image} className="w-full h-full object-cover opacity-20 blur-3xl scale-125" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Main Video Area */}
      <div className="flex-1 relative z-10 flex flex-col items-center justify-center pt-16 pb-32 px-6">
        <div className="relative w-full max-w-5xl aspect-video rounded-[3rem] bg-black/40 border border-white/10 shadow-3xl overflow-hidden group">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
             <div className="relative mb-6">
               <div className="h-32 w-32 rounded-full border-4 border-[#4fb9af]/40 p-1 animate-pulse">
                  <img src={selectedExpert?.image} className="h-full w-full rounded-full object-cover shadow-2xl" />
               </div>
               <div className="absolute bottom-1 right-1 h-6 w-6 bg-severity-normal rounded-full border-4 border-black" />
             </div>
             <h3 className="text-white text-3xl font-black tracking-tight mb-2">{selectedExpert?.name}</h3>
             <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
               <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
               <span className="text-white/80 text-[10px] font-black uppercase tracking-widest">Live Consultation</span>
             </div>
          </div>

          {/* User PiP */}
          <motion.div 
            drag
            dragConstraints={{ left: -400, right: 400, top: -200, bottom: 200 }}
            className="absolute top-6 right-6 h-44 w-32 bg-neutral-900 rounded-3xl border border-white/20 shadow-elevated overflow-hidden z-20 cursor-move active:scale-95 transition-transform"
          >
            {!isCamOn ? (
              <div className="h-full w-full flex flex-col items-center justify-center gap-2 bg-neutral-800 text-white/20">
                <CameraOff className="h-6 w-6" />
                <span className="text-[8px] uppercase font-black">Camera Off</span>
              </div>
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center">
                <UserRound className="h-10 w-10 text-white/5" />
                <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
                  <div className={`h-1 w-1 rounded-full ${isMicOn ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-white text-[8px] font-black uppercase tracking-widest">You</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* HUD Overlay Toggles */}
          <AnimatePresence>
            {activeSidebar !== "none" && (
              <motion.div 
                initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }}
                className="absolute top-0 right-0 bottom-0 w-[320px] bg-black/60 backdrop-blur-3xl border-l border-white/10 z-30 p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-white text-xs font-black uppercase tracking-widest flex items-center gap-2">
                    {activeSidebar === "chat" ? <MessageSquare className="h-4 w-4 text-[#4fb9af]" /> : <Activity className="h-4 w-4 text-primary" />}
                    {activeSidebar === "chat" ? "Meeting Chat" : "Patient Diagnostics"}
                  </h4>
                  <button onClick={() => setActiveSidebar("none")} className="p-1 rounded-lg hover:bg-white/10 text-white/40">
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {activeSidebar === "chat" ? (
                  <>
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                      {messages.map((m, i) => (
                        <div key={i} className={`flex flex-col ${m.from === 'me' ? 'items-end' : 'items-start'}`}>
                          <div className={`max-w-[85%] p-3 rounded-[1.25rem] text-xs font-medium leading-relaxed
                            ${m.from === 'me' ? 'bg-[#1a3a5f] text-white rounded-tr-none' : 'bg-white/10 text-white/90 border border-white/10 rounded-tl-none'}`}>
                            {m.text}
                          </div>
                          <span className="text-[9px] text-white/30 font-black mt-1 px-1 uppercase">{m.time}</span>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex items-center gap-2 text-white/40 italic text-[10px] font-medium px-1">
                          <Terminal className="h-3 w-3 animate-pulse" /> {selectedExpert?.name.split(' ')[0]} is typing...
                        </div>
                      )}
                    </div>
                    <div className="mt-6 relative">
                      <Input placeholder="Type a message..." className="h-12 rounded-2xl bg-white/5 border-white/10 text-white text-xs font-medium pr-12 focus:border-[#4fb9af]/50" />
                      <button className="absolute right-2 top-2 h-8 w-8 rounded-xl bg-[#4fb9af] text-white flex items-center justify-center">
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-6 overflow-y-auto custom-scrollbar pr-2">
                    <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
                      <p className="text-[10px] font-black uppercase text-white/40 mb-3 tracking-widest">Shared Screening Data</p>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-black text-white/80 uppercase">
                            <span>Facial Score</span>
                            <span>{result?.facialScore || 72}%</span>
                          </div>
                          <Progress value={result?.facialScore || 72} className="h-1.5 bg-white/10" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-black text-white/80 uppercase">
                            <span>Behavioral</span>
                            <span>{result?.behavioralScore || 64}%</span>
                          </div>
                          <Progress value={result?.behavioralScore || 64} className="h-1.5 bg-white/10" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
                       <p className="text-[10px] font-black uppercase text-white/40 mb-2 tracking-widest">Global Severity</p>
                       <p className="text-xl font-black text-severity-moderate uppercase tracking-tight">{result?.severity || "Moderate"}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Persistent Meeting Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-40 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <div className="bg-white/10 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/10 flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-severity-normal animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-white font-mono text-sm font-black">{formatTime(callTime)}</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-white/60 text-xs font-black uppercase tracking-widest bg-black/20 px-4 py-2 rounded-xl border border-white/5">
            <ShieldCheck className="h-3.5 w-3.5" /> Encrypted
          </div>
        </div>
        <Badge className="bg-white/5 backdrop-blur-md text-white border-white/10 px-4 py-1.5 rounded-xl font-bold italic">
          Meeting ID: KM-829-441
        </Badge>
      </div>

      {/* Control Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-center z-40 pointer-events-none">
        <div className="bg-neutral-900/80 backdrop-blur-3xl border border-white/10 p-4 rounded-[2.5rem] flex items-center gap-4 shadow-3xl pointer-events-auto">
          <button 
            onClick={() => setIsMicOn(!isMicOn)}
            className={`h-14 w-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all
              ${isMicOn ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-red-500 text-white'}`}
          >
            {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </button>
          
          <button 
            onClick={() => setIsCamOn(!isCamOn)}
            className={`h-14 w-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all
              ${isCamOn ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-red-500 text-white'}`}
          >
            {isCamOn ? <CameraIcon className="h-5 w-5" /> : <CameraOff className="h-5 w-5" />}
          </button>

          <div className="w-[1px] h-8 bg-white/10 mx-1" />

          <button 
            onClick={() => setActiveSidebar(activeSidebar === "chat" ? "none" : "chat")}
            className={`h-14 w-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:bg-white/10
              ${activeSidebar === "chat" ? 'text-[#4fb9af] bg-[#4fb9af]/10' : 'text-white/60'}`}
          >
            <MessageSquare className="h-5 w-5" />
          </button>

          <button 
            onClick={() => setActiveSidebar(activeSidebar === "stats" ? "none" : "stats")}
            className={`h-14 w-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all hover:bg-white/10
              ${activeSidebar === "stats" ? 'text-primary bg-primary/10' : 'text-white/60'}`}
          >
            <Activity className="h-5 w-5" />
          </button>

          <div className="w-[1px] h-8 bg-white/10 mx-1" />

          <Button 
            variant="destructive" 
            className="h-14 px-8 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-red-500/20"
            onClick={() => setView("DIRECTORY")}
          >
            Leave
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <ScreenLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="h-full"
        >
          {view === "DIRECTORY" && renderDirectory()}
          {view === "DETAIL" && renderDetail()}
          {view === "LOBBY" && renderLobby()}
          {view === "LIVE" && renderLive()}
        </motion.div>
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="bg-card w-full max-w-sm rounded-[40px] p-10 text-center border border-white/20 shadow-elevated"
            >
              <div className="h-20 w-20 rounded-full bg-severity-normal/20 flex items-center justify-center text-severity-normal mx-auto mb-6">
                <CheckCircle2 className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-black mb-2">Booking Confirmed!</h3>
              <p className="text-sm text-muted-foreground mb-8">Your appointment with {selectedExpert?.name} is scheduled successfully.</p>
              <Progress value={100} className="h-1 bg-primary/10 mb-8" />
              <p className="text-[10px] font-black uppercase tracking-widest text-primary animate-pulse">Entering Live Room...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenLayout>
  );
};

export default DoctorConnectScreen;

