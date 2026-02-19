import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import PatientLayout from "../layouts/PatientLayout";
import PatientDashboard from "../pages/patient/PatientDashboard";
import PatientAddProfile from "../pages/patient/PatientAddProfile";
import PatientHistory from "../pages/patient/PatientHistory";
import PatientResetPassword from "../pages/patient/PatientResetPassword";
import PatientAddRecord from "../pages/patient/PatientAddRecord";
import PatientUpload from "../pages/patient/PatientUpload";
import PatientProfile from "../pages/patient/PatientProfile";
import PatientRecordDetail from "../pages/patient/PatientRecordDetail";
import PatientLedgerDetail from "../pages/patient/PatientLedgerDetail";
import DoctorAccess from "../pages/doctor/DoctorAccess";
import DoctorOTP from "../pages/doctor/DoctorOTP";
import DoctorExpired from "../pages/doctor/DoctorExpired";
import DoctorPatientView from "../pages/doctor/DoctorPatientView";
import DoctorRecordOverlay from "../pages/doctor/DoctorRecordOverlay";
import DoctorLayout from "../layouts/DoctorLayout";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminUserView from "../pages/admin/AdminUserView";
import AdminAuditLogs from "../pages/admin/AdminAuditLogs";
import AdminSettings from "../pages/admin/AdminSettings";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import Terms from "../pages/legal/Terms";
import HIPAA from "../pages/legal/HIPAA";
import Security from "../pages/legal/Security";



export default function AppRoutes() {
  console.log("AppRoutes rendered");
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<Terms />} />
          <Route path="/hipaa-compliance" element={<HIPAA />} />
          <Route path="/security" element={<Security />} />
        </Route>

        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route path="/patient" element={<PatientLayout />}>
          <Route path="dashboard" element={<PatientDashboard />} />
          <Route path="/patient/profile/add" element={<PatientAddProfile />} />
          <Route path="/patient/reset-password" element={<PatientResetPassword />} />
          <Route path="history" element={<PatientHistory />} />
          <Route
            path="history/:id"
            element={<PatientRecordDetail />}
          />
          <Route path="add-record" element={<PatientAddRecord />} />
          <Route path="upload" element={<PatientUpload />} />
          <Route
            path="upload/:id"
            element={<PatientLedgerDetail />}
          />

          <Route path="profile" element={<PatientProfile />} />
        </Route>
        <Route path="/doctor" element={<DoctorLayout />}>
          <Route path="access" element={<DoctorAccess />} />
          <Route path="otp" element={<DoctorOTP />} />
          <Route path="expired" element={<DoctorExpired />} />
          <Route path="patient-view" element={<DoctorPatientView />} />
          <Route path="record/:id" element={<DoctorRecordOverlay />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>

          <Route path="dashboard" element={<AdminDashboard />} />

          <Route path="users" element={<AdminUsers />} />

          <Route path="users/:id" element={<AdminUserView />} />

          <Route path="audit-logs" element={<AdminAuditLogs />} />

          <Route path="settings" element={<AdminSettings />} />

        </Route>






        {/* 404 */}
        <Route path="*" element={<div className="container py-5 text-center"><h1>404</h1><p>Page Not Found</p><a href="/">Go Home</a></div>} />
      </Routes>
    </BrowserRouter>
  );
}
