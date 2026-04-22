import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScreeningProvider } from "@/context/ScreeningContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ProfileProvider } from "@/context/ProfileContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { ThemeProvider } from "next-themes";
import BottomNav from "@/components/BottomNav";
import ReminderWatcher from "@/components/ReminderWatcher";

// Eager-load the entry screens (Auth + Home) for fast first paint.
import AuthScreen from "./pages/AuthScreen";
import Index from "./pages/Index";

// Lazy-load all other screens so the initial bundle stays small.
const CaptureScreen = lazy(() => import("./pages/CaptureScreen"));
const QuestionnaireScreen = lazy(() => import("./pages/QuestionnaireScreen"));
const AnalyzingScreen = lazy(() => import("./pages/AnalyzingScreen"));
const ResultsScreen = lazy(() => import("./pages/ResultsScreen"));
const ParentsGuidanceScreen = lazy(() => import("./pages/ParentsGuidanceScreen"));
const HistoryScreen = lazy(() => import("./pages/HistoryScreen"));
const ProgressDashboard = lazy(() => import("./pages/ProgressDashboard"));
const TherapyGamesScreen = lazy(() => import("./pages/TherapyGamesScreen"));
const DailyTasksScreen = lazy(() => import("./pages/DailyTasksScreen"));
const SensoryScannerScreen = lazy(() => import("./pages/SensoryScannerScreen"));
const ParentWellnessScreen = lazy(() => import("./pages/ParentWellnessScreen"));
const SleepScreen = lazy(() => import("./pages/SleepScreen"));
const SiblingGuideScreen = lazy(() => import("./pages/SiblingGuideScreen"));
const ProfilesScreen = lazy(() => import("./pages/ProfilesScreen"));
const DoctorConnectScreen = lazy(() => import("./pages/DoctorConnectScreen"));
const VisualScheduleScreen = lazy(() => import("./pages/VisualScheduleScreen"));
const RewardsScreen = lazy(() => import("./pages/RewardsScreen"));
const CalmToolkitScreen = lazy(() => import("./pages/CalmToolkitScreen"));
const CalmScreen = lazy(() => import("./pages/CalmScreen"));
const ScheduleScreen = lazy(() => import("./pages/ScheduleScreen"));
const RemindersScreen = lazy(() => import("./pages/RemindersScreen"));
const BackupScreen = lazy(() => import("./pages/BackupScreen"));
const SettingsScreen = lazy(() => import("./pages/SettingsScreen"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const ScreenFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-app-canvas">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
  </div>
);

const AuthedRoutes = () => {
  const { user, initializing } = useAuth();
  if (initializing) return <ScreenFallback />;
  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<AuthScreen />} />
      </Routes>
    );
  }

  return (
    <>
      <ReminderWatcher />
      <Suspense fallback={<ScreenFallback />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/capture" element={<CaptureScreen />} />
          <Route path="/questionnaire" element={<QuestionnaireScreen />} />
          <Route path="/analyzing" element={<AnalyzingScreen />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/parents-guidance" element={<ParentsGuidanceScreen />} />
          <Route path="/history" element={<HistoryScreen />} />
          <Route path="/progress" element={<ProgressDashboard />} />
          <Route path="/therapy-games" element={<TherapyGamesScreen />} />
          <Route path="/daily-tasks" element={<DailyTasksScreen />} />
          <Route path="/calm" element={<CalmScreen />} />
          <Route path="/calm-mode" element={<CalmScreen />} />
          <Route path="/calm-toolkit-legacy" element={<CalmToolkitScreen />} />
          <Route path="/sensory-scanner" element={<SensoryScannerScreen />} />
          <Route path="/schedule" element={<ScheduleScreen />} />
          <Route path="/routine-builder" element={<ScheduleScreen />} />
          <Route path="/parent-wellness" element={<ParentWellnessScreen />} />
          <Route path="/sleep" element={<SleepScreen />} />
          <Route path="/sibling-guide" element={<SiblingGuideScreen />} />
          <Route path="/doctor-connect" element={<DoctorConnectScreen />} />
          <Route path="/profiles" element={<ProfilesScreen />} />
          <Route path="/visual-schedule" element={<VisualScheduleScreen />} />
          <Route path="/rewards" element={<RewardsScreen />} />
          <Route path="/calm-toolkit" element={<CalmToolkitScreen />} />
          <Route path="/reminders" element={<RemindersScreen />} />
          <Route path="/backup" element={<BackupScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <BottomNav />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SettingsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AuthProvider>
              <ScreeningProvider>
                <ProfileProvider>
                  <AuthedRoutes />
                </ProfileProvider>
              </ScreeningProvider>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </SettingsProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
