import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/admin/AdminNavbar";
import DashboardFooter from "../components/DashboardFooter";

export default function AdminLayout() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-grid-pattern">

      {/* TOP NAVBAR */}
      <AdminNavbar />

      {/* PAGE CONTENT */}
      <main className="container-fluid px-5 pt-4 flex-grow-1">
        <Outlet />
      </main>

      <DashboardFooter />
    </div>
  );
}
