import { Link } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../components/BrandLogo";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-grid-pattern p-4">
      <div className="row w-100 shadow-lg overflow-hidden bg-surface" style={{ maxWidth: '1000px', borderRadius: '24px' }}>

        {/* LEFT PANEL */}
        <div className="col-md-5 bg-gradient-brand p-5 d-flex flex-column justify-content-center text-white">
          <h2 className="fw-bold display-6 mb-3">Join MyHealthLog</h2>
          <p className="lead fw-light mb-4 text-white-50">
            Start your journey towards better health management today.
          </p>
          <ul className="list-unstyled d-grid gap-3 opacity-75">
            <li className="d-flex gap-2"><span>✓</span> <span>Centralized Records</span></li>
            <li className="d-flex gap-2"><span>✓</span> <span>Doctor Access Portal</span></li>
            <li className="d-flex gap-2"><span>✓</span> <span>Family Account Management</span></li>
          </ul>
        </div>

        {/* FORM PANEL */}
        <div className="col-md-7 p-5 bg-surface d-flex flex-column justify-content-center">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Create Account</h4>
            <Link to="/" className="btn-close"></Link>
          </div>

          <form className="row g-3">

            <div className="col-md-6">
              <div className="form-floating">
                <input type="text" className="form-control" id="fname" placeholder="Full Name" />
                <label htmlFor="fname">Full Name</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating">
                <input type="tel" className="form-control" id="phone" placeholder="Phone" />
                <label htmlFor="phone">Phone Number</label>
              </div>
            </div>

            <div className="col-12">
              <div className="form-floating">
                <input type="email" className="form-control" id="email" placeholder="Email" />
                <label htmlFor="email">Email Address</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-floating position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="pass"
                  placeholder="Password"
                />
                <label htmlFor="pass">Password</label>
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
            </div>

            <div className="col-md-6">
              <div className="form-floating position-relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="form-control"
                  id="cpass"
                  placeholder="Confirm"
                />
                <label htmlFor="cpass">Confirm Password</label>
                <span
                  className="position-absolute top-50 end-0 translate-middle-y me-3 cursor-pointer text-muted"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ zIndex: 10 }}
                >
                  {showConfirmPassword ? (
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
            </div>

            <div className="col-12 mt-4">
              <button className="btn btn-brand w-100 py-3 shadow-sm rounded-pill">
                Create Account
              </button>
            </div>

            <div className="col-12 text-center mt-3">
              <p className="small text-muted">
                Already have an account? <Link to="/login" className="fw-bold text-brand text-decoration-none">Log in</Link>
              </p>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
