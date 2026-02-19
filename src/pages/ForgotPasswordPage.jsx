import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

export default function ForgotPasswordPage() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-4">

      <div className="glass-card p-5 w-100" style={{ maxWidth: '480px' }}>

        <div className="text-center mb-4">
          <BrandLogo size={50} />
          <h4 className="fw-bold mt-3">Reset Password</h4>
          <p className="text-muted small mb-0">
            Enter your email to receive a reset link.
          </p>
        </div>

        <form>
          <div className="form-floating mb-4">
            <input type="email" className="form-control" id="email" placeholder="Email" />
            <label htmlFor="email">Email Address</label>
          </div>

          <button className="btn btn-brand w-100 py-3 shadow-sm mb-3">
            Send Reset Link
          </button>

          <div className="text-center small">
            <span className="text-muted">Remember your password? </span>
            <Link to="/login" className="fw-bold text-brand text-decoration-none">Log in</Link>
          </div>
        </form>

      </div>
    </div>
  );
}
