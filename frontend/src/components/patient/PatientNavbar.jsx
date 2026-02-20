import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import BrandLogo from "../BrandLogo";
import ThemeToggle from "../ThemeToggle";
import { useNotification } from "../NotificationSystem";
import NotificationTab from "../NotificationTab";

export default function PatientNavbar() {
  const navigate = useNavigate();
  const { confirm } = useNotification();
  const [showNotifications, setShowNotifications] = useState(false);

  // Close notifications on outside click
  useEffect(() => {
    const handleClick = () => setShowNotifications(false);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const links = [
    { label: "Home", path: "/patient/dashboard" },
    { label: "History", path: "/patient/history" },
    { label: "Records", path: "/patient/add-record" },
    { label: "Upload", path: "/patient/upload" },
    { label: "Profile", path: "/patient/profile" },
  ];

  const handleLogout = async () => {
    const isConfirmed = await confirm("Are you sure you want to log out?", "Logout Confirmation");
    if (isConfirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      navigate("/login");
    }
  };

  return (
    <nav className="navbar px-4 py-2 shadow-sm d-flex align-items-center justify-content-between position-relative">

      {/* LEFT LOGO */}
      <div className="d-flex align-items-center gap-2 cursor-pointer" onClick={() => navigate("/patient/dashboard")}>
        <div className="scale-75 origin-left" style={{ transform: 'scale(0.8)' }}>
          <BrandLogo size={42} />
        </div>
      </div>

      {/* CENTER LINKS */}
      <div className="d-flex gap-2">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            className={({ isActive }) => `nav-link-animated text-decoration-none ${isActive ? 'active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* RIGHT ACTIONS */}
      <div className="d-flex align-items-center gap-3">
        <ThemeToggle />

        {/* Notifications */}
        <div className="notification-bell-container" onClick={(e) => {
          e.stopPropagation();
          setShowNotifications(!showNotifications);
        }}>
          <span className="fs-5">🔔</span>
          <span className="notification-badge">2</span>

          {showNotifications && (
            <NotificationTab onClose={() => setShowNotifications(false)} />
          )}
        </div>

        {/* avatar */}
        <div
          onClick={() => navigate("/patient/profile")}
          className="rounded-circle bg-secondary cursor-pointer border"
          title="View Profile"
          style={{ width: 34, height: 34, background: 'url(https://i.pravatar.cc/150) center/cover' }}
        />

        <button
          onClick={handleLogout}
          className="btn btn-outline-danger btn-sm rounded-pill px-3"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}
