import { Outlet, Link } from "react-router-dom";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

export default function PublicLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar px-4 py-3 shadow-sm">
        <Link className="navbar-brand" to="/">
          MyHealthLog
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          <ThemeToggle />
          <Link to="/login" className="btn btn-outline-secondary rounded-pill px-4">
            Login
          </Link>
          <Link to="/doctor/access" className="btn btn-brand rounded-pill px-4">
            Doctor
          </Link>
        </div>
      </nav>
      <div className="flex-grow-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
