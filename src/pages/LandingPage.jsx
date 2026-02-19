import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-vh-100 d-flex flex-column bg-bg-body overflow-hidden position-relative">

      <div className="position-fixed top-0 start-0 w-100 h-100" style={{ zIndex: -1 }}>
        <div className="position-absolute top-0 start-0 bg-gradient-brand opacity-10 rounded-circle" style={{ width: '600px', height: '600px', filter: 'blur(80px)', transform: 'translate(-20%, -20%)' }}></div>
        <div className="position-absolute bottom-0 end-0 bg-info opacity-10 rounded-circle" style={{ width: '500px', height: '500px', filter: 'blur(100px)', transform: 'translate(20%, 20%)' }}></div>
      </div>



      <section className="container py-5 mt-5 flex-grow-1 d-flex align-items-center">
        <div className="row align-items-center w-100 g-5">

          <div className="col-lg-6 animate-fade-in-up">
            <span className="badge badge-soft bg-soft-purple text-brand mb-3 border border-light shadow-sm">
              ✨ The Future of Health Records
            </span>
            <h1 className="display-3 fw-bold mb-4 lh-sm text-dark">
              Your health journey, <br />
              <span className="text-gradient">reimagined.</span>
            </h1>
            <p className="lead text-muted mb-5" style={{ maxWidth: '480px' }}>
              Securely store, manage, and share your medical history with our advanced digital health log platform.
            </p>
            <div className="d-flex gap-3">
              <button
                onClick={() => navigate("/login")}
                className="btn btn-brand btn-lg px-5 py-3 shadow-sm"
              >
                Get Started
              </button>
            </div>
          </div>

          <div className="col-lg-6 d-none d-lg-block animate-fade-in-up delay-200">
            <div className="position-relative">
              <div className="glass-card p-4 position-absolute top-0 start-0 shadow-lg" style={{ transform: 'rotate(-6deg) translate(-20px, -20px)', zIndex: 1, maxWidth: '200px' }}>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <div className="bg-soft-green p-2 rounded-circle">✅</div>
                  <div>
                    <small className="d-block text-muted">Status</small>
                    <span className="fw-bold">Healthy</span>
                  </div>
                </div>
                <div className="progress" style={{ height: '6px' }}>
                  <div className="progress-bar bg-success" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="glass-card p-5 text-center shadow-2xl position-relative z-0">
                <div className="mb-4">
                  <BrandLogo size={80} />
                </div>
                <h4 className="fw-bold mb-2">MyHealthLog</h4>
                <p className="text-muted">Centralized Medical Records</p>
                <div className="d-flex justify-content-center gap-2 mt-4">
                  <img src="https://i.pravatar.cc/100?img=1" className="rounded-circle border border-2 border-white shadow-sm" width="40" alt="user" />
                  <img src="https://i.pravatar.cc/100?img=5" className="rounded-circle border border-2 border-white shadow-sm" width="40" alt="user" />
                  <img src="https://i.pravatar.cc/100?img=8" className="rounded-circle border border-2 border-white shadow-sm" width="40" alt="user" />
                  <div className="rounded-circle bg-light border border-2 border-white shadow-sm d-flex align-items-center justify-content-center fw-bold text-muted" style={{ width: 40, height: 40 }}>+5k</div>
                </div>
              </div>

              <div className="glass-card p-3 position-absolute bottom-0 end-0 shadow-lg" style={{ transform: 'rotate(6deg) translate(40px, 40px)', zIndex: 2, minWidth: '220px' }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white p-2 rounded shadow-sm">
                    📅
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Coming Up</h6>
                    <small className="text-muted">Dr. Smith • Tomorrow</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5 my-5">
        <div className="text-center mb-5">
          <h6 className="text-brand fw-bold text-uppercase tracking-wider">Features</h6>
          <h2 className="fw-bold mt-2">Everything you need</h2>
        </div>
        <div className="row g-4">
          {[
            { title: "Secure Storage", desc: "Bank-grade encryption for all your data.", icon: "🔒" },
            { title: "Instant Sharing", desc: "Share records with doctors in one click.", icon: "🔗" },
            { title: "Smart Reminders", desc: "Never miss a vaccination or checkup.", icon: "🔔" }
          ].map((f, i) => (
            <div key={i} className="col-md-4">
              <div className="glass-card p-4 h-100 text-center hover-lift">
                <div className="fs-1 mb-3">{f.icon}</div>
                <h5 className="fw-bold">{f.title}</h5>
                <p className="text-muted">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
