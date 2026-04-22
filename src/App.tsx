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

import Index from "./pages/Index";
import CaptureScreen from "./pages/CaptureScreen";
import QuestionnaireScreen from "./pages/QuestionnaireScreen";
import AnalyzingScreen from "./pages/AnalyzingScreen";
import ResultsScreen from "./pages/ResultsScreen";
import ParentsGuidanceScreen from "./pages/ParentsGuidanceScreen";
import HistoryScreen from "./pages/HistoryScreen";
import ProgressDashboard from "./pages/ProgressDashboard";
import TherapyGamesScreen from "./pages/TherapyGamesScreen";
import DailyTasksScreen from "./pages/DailyTasksScreen";
import CalmModeScreen from "./pages/CalmModeScreen";
import SensoryScannerScreen from "./pages/SensoryScannerScreen";
import RoutineBuilderScreen from "./pages/RoutineBuilderScreen";
import ParentWellnessScreen from "./pages/ParentWellnessScreen";
import SleepScreen from "./pages/SleepScreen";
import SiblingGuideScreen from "./pages/SiblingGuideScreen";
import ProfilesScreen from "./pages/ProfilesScreen";
import DoctorConnectScreen from "./pages/DoctorConnectScreen";

import VisualScheduleScreen from "./pages/VisualScheduleScreen";
import RewardsScreen from "./pages/RewardsScreen";
import CalmToolkitScreen from "./pages/CalmToolkitScreen";
import RemindersScreen from "./pages/RemindersScreen";
import BackupScreen from "./pages/BackupScreen";
import AuthScreen from "./pages/AuthScreen";
import SettingsScreen from "./pages/SettingsScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AuthedRoutes = () => {
  const { user, initializing } = useAuth();
  if (initializing) return null;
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
        <Route path="/calm-mode" element={<CalmModeScreen />} />
        <Route path="/sensory-scanner" element={<SensoryScannerScreen />} />
        <Route path="/routine-builder" element={<RoutineBuilderScreen />} />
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
