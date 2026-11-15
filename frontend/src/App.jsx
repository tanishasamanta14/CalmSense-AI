import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import AppLayout from './layouts/AppLayout';

// Pages
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import SignupPage from './pages/Auth/SignupPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import AssessmentIntroPage from './pages/Assessment/AssessmentIntroPage';
import TextAssessmentPage from './pages/Assessment/TextAssessmentPage';
import VoiceAssessmentPage from './pages/Assessment/VoiceAssessmentPage';
import ResultsPage from './pages/Results/ResultsPage';
import SupportChatPage from './pages/Support/SupportChatPage';
import ExercisesListPage from './pages/Exercises/ExercisesListPage';
import BreathingExercisePage from './pages/Exercises/BreathingExercisePage';
import HistoryPage from './pages/History/HistoryPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import SettingsPage from './pages/Settings/SettingsPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';

import ScrollToTop from './components/common/ScrollToTop';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Landing & Marketing */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
          </Route>

          {/* Authentication Pages */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Authenticated Dashboard & Feature Workspace */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/assessment" element={<AssessmentIntroPage />} />
            <Route path="/assessment/text" element={<TextAssessmentPage />} />
            <Route path="/assessment/voice" element={<VoiceAssessmentPage />} />
            <Route path="/results/:id" element={<ResultsPage />} />
            <Route path="/support" element={<SupportChatPage />} />
            <Route path="/exercises" element={<ExercisesListPage />} />
            <Route path="/exercises/breathing" element={<BreathingExercisePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
