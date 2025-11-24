import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Public Components
import Phome from "../components/homepage/Phome";
import NotFoundPage from "../components/NotFoundPage";
import VerifyEmailPage from "../components/shared/VerifyEmailPage";
import FAQSection from "../components/extrahome/FAQSection";
import PreRegister from "../components/auth/login/Preregister";
import VerificationError from "../components/auth/login/VerificationError";
import VerificationSuccess from "../components/auth/login/VerificationSuccess";
import VerifyCode from "../components/auth/login/VerifyCode";
import UnifiedLogin from "../components/auth/login/UnifiedLogin";
import SpecialistLogin from "../components/specialist/auth/SpecialistLogin";
import AdminLogin from "../components/admin/auth/AdminLogin";

// User Components - Auth
import UserRegister from "../components/user/auth/Sregistro";

// User Components - Profile
import UserProfile from "../components/user/profile/Pperfil";
import UserSettings from "../components/user/profile/Ajustes";

// User Components - Appointments
import NewAppointment from "../components/user/appointments/NewAppointment";
import ScheduledDays from "../components/user/appointments/ScheduledDays";
import UserCards from "../components/user/appointments/Cards";

// User Components - History
import ClinicalHistory from "../components/user/clinicalHistory/ClinicalHistory";
import GoDoctorAppointment from "../components/user/doctorAppointment/GoDoctorAppointment";

// Specialist Components - Auth
// import SpecialistLogin from "../components/specialist/auth/Pinsesion"; // Unused

// Specialist Components - Appointments
import SpecialistAppointmentView from "../components/specialist/appointments/SpecialistAppointmentView";
import SpecialistSchedule from "../components/specialist/appointments/SpecialistSchedule";

// Specialist Components - Profile
import SpecialistProfile from "../components/specialist/profile/DoctorProfile";

// Admin Components - Auth
// import AdminLogin from "../components/admin/auth/Tinsesion"; // Unused

// Admin Components - Dashboard
import AdminDashboard from "../components/admin/dashboard/Pin";
import AnalyticsDashboard from "../components/admin/DashboardAnalytics/AnalyDashboard";

// Admin Components - Management
import UserManagement from "../components/admin/user/UserSection";
import SpecialistManagement from "../components/admin/specialist/SpecialistsSection";
import ServiceManagement from "../components/homepage/sections/ServicesSection";
import RecentActivity from "../components/admin/recentActivity/RecentActivityTable";

// Shared Components
import PatientProfile from "../components/specialist/patientHome/PatientProfile";
import SymptomQuestionnaire from "../components/specialist/AssistanceConsultation/SymptomQuestionnaire";
import MedicalAppointmentSection from "../components/specialist/AssistanceConsultation/MedicalAppointmentSection";
import CancelAppointmentPage from "../components/specialist/cancelAppointment/CancelAppointmentPage";
import PasswordRecovery from "../components/specialist/recoverPassword/PasswordRecovery";
import TeleconsultaSurvey from "../components/specialist/AssistanceConsultation/TeleconsultaSurvey";

// Layout Components
import { MainLayout } from "../components/shared/layout/MainLayout";
import { AdminLayout } from "../components/admin/dashboard/AdminLayout";
import { SpecialistLayout } from "../components/specialist/profile/SpecialistLayout";
import { UserLayout } from "../components/user/profile/UserLayout";

// Protected Route Component
const ProtectedRoute = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
}) => {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

// Redirect based on role
const RoleRedirect = () => {
  const { role } = useAuth();

  if (role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  } else if (role === "specialist") {
    return <Navigate to="/specialist/dashboard" replace />;
  } else if (role === "user") {
    return <Navigate to="/user/profile" replace />;
  }

  return <Navigate to="/login" replace />;
};

// Main App Routes Component
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Phome />} />
      <Route path="/register" element={<UserRegister />} />
      <Route path="/login" element={<UnifiedLogin />} />
      <Route path="/login/user" element={<UnifiedLogin />} />
      <Route path="/login/specialist" element={<SpecialistLogin />} />
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/verify-code" element={<VerifyCode />} />
      <Route path="/verification-success" element={<VerificationSuccess />} />
      <Route path="/verification-error" element={<VerificationError />} />
      <Route path="/faq" element={<FAQSection />} />
      <Route path="/pre-register" element={<PreRegister />} />

      {/* User Routes */}
      <Route
        path="/user/*"
        element={
          <ProtectedRoute allowedRoles={["user"]}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="profile" element={<UserProfile />} />
        <Route path="settings" element={<UserSettings />} />
        <Route path="calendar" element={<NewAppointment />} />
        <Route path="appointments" element={<ScheduledDays />} />
        <Route path="history" element={<ClinicalHistory />} />
        <Route path="cards" element={<UserCards />} />
        <Route
          path="appointment/:appointmentId"
          element={<GoDoctorAppointment />}
        />
      </Route>

      {/* Specialist Routes */}
      <Route
        path="/specialist/*"
        element={
          <ProtectedRoute allowedRoles={["specialist"]}>
            <SpecialistLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<SpecialistProfile />} />
        <Route path="appointments" element={<SpecialistSchedule />} />
        <Route
          path="appointment/:appointmentId"
          element={<SpecialistAppointmentView />}
        />
        <Route path="patient/:patientId" element={<PatientProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="analytics" element={<AnalyticsDashboard />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="specialists" element={<SpecialistManagement />} />
        <Route path="services" element={<ServiceManagement />} />
        <Route path="activity" element={<RecentActivity />} />
      </Route>

      {/* Public Service Routes */}
      <Route path="/symptom-questionnaire" element={<SymptomQuestionnaire />} />
      <Route
        path="/medical-appointment"
        element={<MedicalAppointmentSection />}
      />
      <Route path="/cancel-appointment" element={<CancelAppointmentPage />} />
      <Route path="/recover-password" element={<PasswordRecovery />} />
      <Route path="/satisfaction-survey" element={<TeleconsultaSurvey />} />
      <Route path="/pago" element={<NewAppointment />} />

      {/* Error Routes */}
      <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

// Unified Login Component (now imported from components/auth/login/UnifiedLogin)

export default AppRoutes;
