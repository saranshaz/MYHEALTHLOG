import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BrandLogo from "../../components/BrandLogo";
import { useNotification } from "../../components/NotificationSystem";

export default function DoctorAccess() {

  const navigate = useNavigate();
  const { notify } = useNotification();
  const [secureLink, setSecureLink] = useState("");

  const handleContinue = (e) => {
    e.preventDefault();
    if (!secureLink) {
      notify.warning("Please enter a valid link.");
      return;
    }
    notify.success("Verifying link...");
    navigate("/doctor/otp");
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setSecureLink(text);
      notify.info("Link pasted from clipboard 📋");
    } catch {
      notify.error("Clipboard permission blocked");
    }
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-grid-pattern p-4">

      <div className="glass-card p-5 w-100 position-relative overflow-hidden" style={{ maxWidth: 480 }}>

        {/* Decorative Blur */}
        <div className="position-absolute top-0 start-0 bg-gradient-brand opacity-10 rounded-circle" style={{ width: 200, height: 200, filter: 'blur(60px)', transform: 'translate(-50%, -50%)' }}></div>

        <div className="position-relative z-1 text-center">
          <BrandLogo size={40} />

          <h4 className="fw-bold mt-3 mb-1">Access Patient Records</h4>
          <p className="text-muted small mb-4">
            Securely access shared health information via invite link.
          </p>

          <form onSubmit={handleContinue} className="text-start">

            <div className="mb-3">
              <label className="form-label small fw-bold text-uppercase text-muted">Doctor Name</label>
              <input required className="form-control" placeholder="Dr. Sarah Johnson" />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold text-uppercase text-muted">Clinic / Hospital</label>
              <input required className="form-control" placeholder="Central General Hospital" />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-uppercase text-muted">Secure Link (Paste URL)</label>
              <div className="input-group">
                <span className="input-group-text bg-white-50 border-end-0">🔗</span>
                <input
                  type="text"
                  value={secureLink}
                  onChange={(e) => setSecureLink(e.target.value)}
                  className="form-control border-start-0 ps-0"
                  placeholder="https://myhealthlog.com/secure/..."
                />
                <button type="button" onClick={pasteFromClipboard} className="btn btn-light border">Paste</button>
              </div>
            </div>

            <button type="submit" className="btn btn-brand w-100 py-3 shadow-lg">
              Continue to Portal
            </button>

          </form>

          <p className="small text-muted mt-4 mb-0">
            Don’t have an invite link? <span onClick={() => navigate("/")} className="text-brand fw-bold cursor-pointer">Go back</span>
          </p>
        </div>

      </div>

    </div>
  );
}
