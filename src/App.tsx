import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AppProvider } from "@/contexts/AppContext";
import Navbar from "@/components/Navbar";
import NotificationBanner from "@/components/NotificationBanner";
import RouteTransition from "@/components/RouteTransition";
import { SkeletonPage } from "@/components/SkeletonCard";
import Home from "./pages/Home";

// Lazy load non-critical routes
const Jobs = lazy(() => import("./pages/Jobs"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const CandidateDashboard = lazy(() => import("./pages/CandidateDashboard"));
const CompanyDashboard = lazy(() => import("./pages/CompanyDashboard"));
const Advertise = lazy(() => import("./pages/Advertise"));
const AdWizard = lazy(() => import("./pages/AdWizard"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const Install = lazy(() => import("./pages/Install"));
const HelpNotifications = lazy(() => import("./pages/HelpNotifications"));
const About = lazy(() => import("./pages/About"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
    <div className="ptr-spin" style={{ fontSize: 28, color: 'hsl(var(--ink3))' }}>⟳</div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppProvider>
            <Navbar />
            <NotificationBanner />
            <Suspense fallback={<PageLoader />}>
              <RouteTransition>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/vagas" element={<Jobs />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/cadastro" element={<Register />} />
                  <Route path="/esqueci-senha" element={<ForgotPassword />} />
                  <Route path="/redefinir-senha" element={<ResetPassword />} />
                  <Route path="/candidato" element={<CandidateDashboard />} />
                  <Route path="/empresa" element={<CompanyDashboard />} />
                  <Route path="/anunciar" element={<Advertise />} />
                  <Route path="/criar-anuncio" element={<AdWizard />} />
                  <Route path="/admin" element={<AdminPanel />} />
                  <Route path="/instalar" element={<Install />} />
                  <Route path="/ajuda-notificacoes" element={<HelpNotifications />} />
                  <Route path="/sobre" element={<About />} />
                  <Route path="/termos" element={<Terms />} />
                  <Route path="/privacidade" element={<Privacy />} />
                  <Route path="/contato" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </RouteTransition>
            </Suspense>
          </AppProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
