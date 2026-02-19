import { NavLink, useNavigate } from "react-router-dom";
import BrandLogo from "../BrandLogo";

export default function AdminNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-bottom px-4 py-2 d-flex align-items-center shadow-sm">

      {/* LEFT — LOGO */}
      <div
        onClick={() => navigate("/admin/dashboard")}
        className="d-flex align-items-center gap-3 cursor-pointer"
        style={{ cursor: "pointer" }}
      >
        <div className="scale-75 origin-left">
          <BrandLogo size={42} />
        </div>

        <div className="d-flex flex-column lh-1" style={{ marginTop: -8 }}>
          <small className="text-brand fw-bold text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
            Admin Portal
          </small>
        </div>
      </div>

      {/* CENTER — LINKS */}
      <div className="mx-auto d-flex gap-2">

        {[
          { name: "Dashboard", path: "/admin/dashboard" },
          { name: "Users", path: "/admin/users" },
          { name: "Audit Logs", path: "/admin/audit-logs" },
          { name: "Settings", path: "/admin/settings" },
        ].map((l) => (
          <NavLink
            key={l.name}
            to={l.path}
            className={({ isActive }) => `nav-link-animated text-decoration-none ${isActive ? 'active' : ''}`}
          >
            {l.name}
          </NavLink>
        ))}

      </div>

      {/* RIGHT — ACTIONS */}
      <div className="d-flex align-items-center gap-3">

        {/* USER DROPDOWN */}
        <div className="dropdown">

          <button
            className="btn d-flex align-items-center gap-2 border rounded-pill px-3 glass-card py-1"
            data-bs-toggle="dropdown"
          >
            <span className="fw-semibold small">
              Admin User
            </span>

            <div
              className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 28, height: 28 }}
            >
              A
            </div>
          </button>

          <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 mt-2">

            <li>
              <button
                className="dropdown-item"
                onClick={() => navigate("/admin/settings")}
              >
                Settings
              </button>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <button
                className="dropdown-item text-danger"
                onClick={() => navigate("/")}
              >
                Logout
              </button>
            </li>

          </ul>
        </div>

      </div>

    </nav>
  );
}
