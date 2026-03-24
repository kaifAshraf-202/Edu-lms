import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PublicLayout, DashboardLayout } from "@/layouts/Layouts";
import LandingPage from "./pages/LandingPage";
import { LoginPage, SignupPage } from "./pages/AuthPages";
import Dashboard from "./pages/Dashboard";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import VideoLearningPage from "./pages/VideoLearningPage";
import QuizPage from "./pages/QuizPage";
import MaterialsPage from "./pages/MaterialsPage";
import PaymentPage from "./pages/PaymentPage";
import CertificatePage from "./pages/CertificatePage";
import AdminPage from "./pages/AdminPage";
import ProfilePage from "./pages/ProfilePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes with Navbar */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:id" element={<CourseDetailsPage />} />
            <Route path="/pricing" element={<PaymentPage />} />
            <Route path="/learn/:id" element={<VideoLearningPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/* Dashboard routes with Sidebar */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/materials" element={<MaterialsPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/certificate" element={<CertificatePage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Auth pages (no layout) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
