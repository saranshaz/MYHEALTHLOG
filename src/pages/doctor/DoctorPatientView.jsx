import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../../components/BrandLogo";

export default function DoctorPatientView() {
  const navigate = useNavigate();

  const [secondsLeft, setSecondsLeft] = useState(45 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    if (secondsLeft <= 0) {
      navigate("/doctor/expired");
    }

    return () => clearInterval(timer);
  }, [secondsLeft, navigate]);

  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="bg-grid-pattern min-vh-100">

      {/* ======================
            TOP NAVBAR
      ====================== */}
      <nav className="navbar navbar-expand-lg fixed-top shadow-sm px-4 py-3" style={{ background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)' }}>
        <div className="d-flex w-100 justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="bg-gradient-brand text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: 32, height: 32, fontSize: 18, fontWeight: 'bold' }}>+</div>
            <span className="fw-bold text-dark tracking-tight">MyHealthLog <span className="ms-2 badge badge-soft bg-soft-blue text-brand">DOCTOR</span></span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-white btn-sm shadow-sm" onClick={() => window.print()}>🖨️ Print</button>
            <button className="btn btn-brand btn-sm shadow-sm" onClick={() => alert("PDF downloaded")}>Download Summary</button>

            <button className="btn btn-outline-danger btn-sm shadow-sm d-flex align-items-center gap-2" onClick={() => navigate("/doctor/access")}>
              <span>⬅</span> Exit Session
            </button>
            <div className="vr mx-2"></div>

            <div className="d-flex align-items-center gap-2">
              <img src="https://i.pravatar.cc/40?img=33" alt="doctor" className="rounded-circle border border-2 border-white shadow-sm" width="36" height="36" />
              <div className="d-none d-md-block lh-1 text-end">
                <div className="fw-bold small">Dr. Sarah Jenkins</div>
                <small className="text-muted" style={{ fontSize: '0.75rem' }}>St. Mary’s Hospital</small>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ======================
            MAIN CONTENT
      ====================== */}

      <div className="container py-5 mt-5" style={{ maxWidth: 980 }}>

        {/* PATIENT CARD */}
        <div className="glass-card p-4 mb-4 animate-fade-in-up">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h3 className="fw-bold mb-1">
                John Doe, 34{" "}
                <span className="badge bg-soft-orange text-warning ms-2 small" style={{ fontSize: '0.5em', verticalAlign: 'middle' }}>READ-ONLY ACCESS</span>
              </h3>
              <div className="small text-muted font-monospace">
                PID: MHL-8829-01
              </div>
            </div>

            <div className="text-center">
              <div className="small text-danger fw-bold mb-1 tracking-wider" style={{ fontSize: '0.7em' }}>SESSION EXPIRING IN</div>
              <div className="d-flex gap-1 justify-content-center font-monospace fw-bold text-dark fs-5">
                <span className="bg-white px-2 rounded border">{h}</span>:
                <span className="bg-white px-2 rounded border">{m}</span>:
                <span className="bg-white px-2 rounded border text-danger">{s}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RESTRICTED NOTICE */}
        <div className="alert alert-soft-primary border-0 d-flex justify-content-between align-items-center shadow-sm animate-fade-in-up delay-100 mb-5">
          <div className="small">
            <span className="fs-5 me-2">🔒</span> <strong>Restricted View Active</strong> — You are viewing only records shared for this session.
          </div>
          <span className="text-brand fw-bold small cursor-pointer hover-underline" onClick={() => alert("Security policy")}>
            Security Policy →
          </span>
        </div>

        {/* ======================
              SECTIONS
        ====================== */}

        <Section
          title="Vaccinations"
          cards={[
            {
              title: "COVID-19 Vaccination (Pfizer-BioNTech)",
              place: "CITY GENERAL HEALTH CLINIC",
              date: "Oct 12, 2023",
              icon: "💉"
            },
            {
              title: "Annual Influenza Shot",
              place: "CVS PHARMACY – RIVERSIDE",
              date: "Sep 05, 2023",
              icon: "💉"
            },
          ]}
          onView={() => navigate("/doctor/record/1")}
          delay={200}
        />

        <Section
          title="Lab Reports"
          cards={[
            {
              title: "Comprehensive Metabolic Panel (CMP)",
              place: "QUEST DIAGNOSTICS",
              date: "Aug 20, 2023",
              icon: "🧪",
              metrics: [
                ["Glucose", "92 mg/dL"],
                ["Creatinine", "0.9 mg/dL"],
                ["Sodium", "140 mEq/L"],
              ],
            },
          ]}
          onView={() => navigate("/doctor/record/2")}
          delay={300}
        />

        <Section
          title="Prescriptions"
          cards={[
            {
              title: "Lisinopril 10mg",
              place: "DR. ROBERT CHEN, MD",
              date: "Current",
              icon: "💊"
            },
          ]}
          onView={() => navigate("/doctor/record/3")}
          delay={400}
        />

        {/* FOOTER */}
        <div className="text-center small text-muted mt-5 opacity-50">
          This is a temporary session. All data access is logged.<br />
          MYHEALTHLOG SECURE PORTAL v1.2.0
        </div>

      </div>
    </div>
  );
}

/* ======================
        SECTION UI
====================== */

function Section({ title, cards, onView, delay }) {
  return (
    <div className={`mb-5 animate-fade-in-up delay-${delay}`}>
      <h6 className="fw-bold mb-3 text-uppercase text-muted tracking-wider small px-1">{title}</h6>
      {cards.map((c, i) => (
        <div key={i} className="glass-card mb-3 p-0 overflow-hidden hover-lift transition-all">
          <div className="p-4">
            <div className="d-flex justify-content-between">
              <div className="d-flex gap-3">
                <div className="bg-soft-primary p-3 rounded-circle h-100 d-flex align-items-center justify-content-center fs-4">
                  {c.icon || '📄'}
                </div>
                <div>
                  <h5 className="fw-bold mb-1 text-dark">{c.title}</h5>
                  <div className="small text-muted text-uppercase fw-semibold">{c.place}</div>
                </div>
              </div>
              <div className="text-muted small fw-medium">{c.date}</div>
            </div>

            {c.metrics && (
              <div className="row mt-4 pt-3 border-top g-0">
                {c.metrics.map(([k, v]) => (
                  <div key={k} className="col text-center border-end last-border-0">
                    <div className="small text-muted mb-1">{k}</div>
                    <div className="fw-bold text-dark">{v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="bg-soft px-4 py-2 border-top d-flex justify-content-end gap-2">
            <button onClick={onView} className="btn btn-sm btn-white text-brand fw-bold shadow-sm">View Details</button>
            <button onClick={() => alert("PDF")} className="btn btn-sm btn-link text-muted text-decoration-none">Download PDF</button>
          </div>
        </div>
      ))}
    </div>
  );
}
