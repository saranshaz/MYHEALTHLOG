import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../components/BrandLogo";
import { useNotification } from "../components/NotificationSystem";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { notify } = useNotification();

  const handleSubmit = (e) => {
    e.preventDefault();

    const typed = email.trim().toLowerCase();

    // TEMP frontend-only routing logic
    if (typed === "patient@gmail.com") {
      notify.success("Welcome back, Patient! 👋");
      navigate("/patient/dashboard");

    } else if (typed === "admin@gmail.com") {
      notify.success("Welcome Admin! 🔒");
      navigate("/admin/dashboard");
    } else {
      notify.error("Invalid Email. Try 'patient@gmail.com'");
    }
  };

  return (
    <div className="max-vh-100 d-flex align-items-center justify-content-center bg-grid-pattern p-4">

      <div className="row w-100 shadow-lg overflow-hidden bg-surface" style={{ maxWidth: '1000px', borderRadius: '24px' }}>

        {/* LEFT PANEL */}
        <div className="col-md-6 bg-gradient-brand p-5 d-flex flex-column justify-content-center text-white position-relative overflow-hidden">

          <div className="position-relative z-1">
            <h2 className="fw-bold display-6 mb-3">Welcome Back!</h2>
            <p className="lead fw-light mb-5 text-white-50">
              Access your medical history, manage appointments, and stay on top of your health goals.
            </p>
            <div className="d-flex align-items-center gap-3">
              <div className="bg-white bg-opacity-25 p-3 rounded-circle">⚡</div>
              <div>
                <h6 className="mb-0 fw-bold">Fast & Secure</h6>
                <small className="text-white-50">End-to-end encrypted</small>
              </div>
            </div>
          </div>
        </div>

        {/* FORM PANEL */}
        <div className="col-md-6 p-5 bg-surface d-flex flex-column justify-content-center">
          <div className="d-flex justify-content-end mb-4">
            <Link to="/" className="btn-close"></Link>
          </div>

          <div className="text-center mb-4">
            <BrandLogo size={40} />
            <h4 className="fw-bold mt-3">Log in to Account</h4>
            <p className="text-muted small">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="form-floating mb-3">
              <input
                required
                type="text"
                className="form-control"
                id="emailInput"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="emailInput">Email</label>
            </div>

            {/* PASSWORD */}
            <div className="form-floating mb-3 position-relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                className="form-control"
                id="passInput"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="passInput">Password</label>
              <span
                className="position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer text-muted"
                onClick={() => setShowPassword(!showPassword)}
                style={{ zIndex: 10 }}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" />
                    <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="m10.79 12.912-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7.029 7.029 0 0 0 2.79-.588zM5.21 3.088A7.028 7.028 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474L5.21 3.089z" />
                    <path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829l-2.83-2.829zm4.95.708-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12-.708.708z" />
                  </svg>
                )}
              </span>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" />
                <label className="form-check-label small text-muted" htmlFor="rememberMe">Remember me</label>
              </div>
              <Link to="/forgot-password" class="small text-decoration-none fw-semibold text-brand">Forgot password?</Link>
            </div>

            {/* SUBMIT */}
            <button className="btn btn-brand w-100 py-3 shadow-sm rounded-pill">
              Log in safely
            </button>

            <p className="text-center small mt-4 text-muted">
              Don’t have an account? <Link to="/signup" className="fw-bold text-brand text-decoration-none">Create one</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}
