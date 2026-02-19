import { Outlet } from "react-router-dom";
import DashboardFooter from "../components/DashboardFooter";

export default function DoctorLayout() {
    return (
        <div className="d-flex flex-column min-vh-100 bg-grid-pattern">
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <DashboardFooter />
        </div>
    );
}
