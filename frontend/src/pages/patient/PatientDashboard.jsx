import { useNavigate } from "react-router-dom";

export default function PatientDashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Add Medical Record",
      desc: "Keep your health journal updated.",
      path: "/patient/add-record",
      color: "bg-soft-purple",
      icon: "📝"
    },
    {
      title: "View History",
      desc: "See past treatments and visits.",
      path: "/patient/history",
      color: "bg-soft-blue",
      icon: "📅"
    },
    {
      title: "Upload Documents",
      desc: "Store lab reports.",
      path: "/patient/upload",
      color: "bg-soft-green",
      icon: "📂"
    },
    {
      title: "Share Records",
      desc: "Send access to doctors.",
      path: "/patient/history",
      color: "bg-soft-orange",
      icon: "🔗"
    },
  ];

  return (
    <div className="animate-fade-in-up">

      <div className="glass-card p-5 mb-5 position-relative overflow-hidden">
        <div className="position-absolute top-0 end-0 p-5 bg-gradient-brand opacity-10 rounded-circle" style={{ width: 300, height: 300, transform: 'translate(30%, -30%)', filter: 'blur(60px)' }}></div>

        <div className="d-flex justify-content-between align-items-center position-relative z-1 mb-2">

          <div className="d-flex align-items-center gap-4">
            <div
              className="rounded-circle avatar-ring bg-white"
              style={{ width: 64, height: 64, background: 'url(https://i.pravatar.cc/150) center/cover' }}
            />

            <div>
              <h2 className="fw-bold mb-1">Good Morning, Vijay!</h2>
              <div className="d-flex gap-2">
                <span className="badge badge-soft bg-soft-green text-success">Health Score 98%</span>
                <span className="badge badge-soft bg-white text-muted border">Premium Member</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/patient/profile")}
            className="btn btn-white shadow-sm rounded-pill px-4 fw-bold text-brand"
          >
            Manage Profile
          </button>
        </div>

      </div>

      <h5 className="fw-bold mb-3 px-1">Quick Actions</h5>
      <div className="row g-4 mb-5">
        {cards.map((card, i) => (
          <div key={card.title} className={`col-md-3 animate-fade-in-up delay-${(i + 1) * 100}`}>
            <div
              onClick={() => navigate(card.path)}
              className="glass-card p-4 h-100 cursor-pointer hover-lift text-center py-5"
              style={{ cursor: 'pointer' }}
            >
              <div className={`p-3 rounded-circle d-inline-block mb-3 ${card.color} fs-2`}>
                {card.icon}
              </div>
              <h6 className="fw-bold mb-1">{card.title}</h6>
              <p className="text-muted small mb-0 opacity-75">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h5 className="fw-bold mb-3 px-1">Recent Activity</h5>

      <div className="glass-card p-0 overflow-hidden">
        {[
          { text: "Blood Test Results Uploaded", time: "2 days ago", icon: "🩸" },
          { text: "Flu Vaccination Added", time: "1 week ago", icon: "💉" },
          { text: "Appointment Scheduled", time: "Oct 13, 2023", icon: "🗓️" },
        ].map((item, i) => (
          <div
            key={item.text}
            className="d-flex align-items-center justify-content-between px-4 py-4 border-bottom bg-white bg-opacity-50 hover-bg-light transition-all"
          >
            <div className="d-flex align-items-center gap-3">
              <div className="bg-light p-2 rounded-circle">{item.icon}</div>
              <span className="fw-medium">{item.text}</span>
            </div>
            <span className="text-muted small">{item.time}</span>
          </div>
        ))}
        <div className="p-3 text-center bg-soft w-100">
          <small
            className="text-muted fw-bold cursor-pointer hover-text-brand"
            onClick={() => navigate("/patient/history")}
          >
            View All History
          </small>
        </div>

      </div>

    </div>
  );
}
