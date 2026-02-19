import { Outlet } from "react-router-dom";
import PatientNavbar from "../components/patient/PatientNavbar";
import DashboardFooter from "../components/DashboardFooter";

export default function PatientLayout() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-grid-pattern">
      <PatientNavbar />

      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>

      <DashboardFooter />
    </div>
  );
}
