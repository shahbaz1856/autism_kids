import { Shield, Mail, Info, Lock } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";

const sections = [
  {
    icon: Info,
    title: "About This App",
    content:
      "ASD Early Screening is a research tool that uses multimodal AI to screen for Autism Spectrum Disorder in children. It combines facial image analysis (MobileNetV2) with behavioral questionnaire data to provide an estimated severity classification.",
  },
  {
    icon: Lock,
    title: "Privacy & Data Security",
    content:
      "All image processing is performed locally on your device. No personal data, images, or screening results are uploaded to external servers. Your privacy is our top priority.",
  },
  {
    icon: Shield,
    title: "Research Disclaimer",
    content:
      'This application is designed for research and early screening purposes only. It is NOT a certified diagnostic instrument. Results should not be used as a substitute for professional medical evaluation. Always consult with qualified healthcare professionals.',
  },
  {
    icon: Mail,
    title: "Contact",
    content:
      "For research inquiries, collaboration, or feedback, please contact the research team at asd-screening-research@example.com",
  },
];

const AboutScreen = () => {
  return (
    <ScreenLayout>
      <h1 className="mb-1 text-xl font-bold text-foreground">About</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Information, privacy policy, and research details.
      </p>

      <div className="space-y-3">
        {sections.map((section) => (
          <div key={section.title} className="rounded-xl bg-card p-4 shadow-card">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <section.icon className="h-4 w-4 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{section.content}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-[10px] text-muted-foreground">
          Version 1.0.0 • Built for Academic Research
        </p>
      </div>
    </ScreenLayout>
  );
};

export default AboutScreen;
