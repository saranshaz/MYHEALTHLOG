import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const allLogs = [
    {
      id: 1,
      doctor: "Dr. Smith",
      patient: "John Doe",
      category: "Lab Report",
      time: "Oct 24, 2023 10:45 AM",
      status: "Viewed",
    },
    {
      id: 2,
      doctor: "Dr. Sarah Lee",
      patient: "Alice Johnson",
      category: "Prescription",
      time: "Oct 24, 2023 9:00 AM",
      status: "Viewed",
    },
    {
      id: 3,
      doctor: "Dr. Brown",
      patient: "Robert Chen",
      category: "Vaccination",
      time: "Oct 23, 2023 6:20 PM",
      status: "Expired",
    },
    {
      id: 4,
      doctor: "Dr. Emily Stone",
      patient: "Rahul Kumar",
      category: "Scan",
      time: "Oct 23, 2023 4:10 PM",
      status: "Viewed",
    },
  ];

  const stats = [
    { title: "Total Patients", value: "12,402", trend: "+12%" },
    { title: "Active Share Links", value: "1,209", trend: "+5%" },
    { title: "Expired Today", value: "450", trend: "-2%" },
    { title: "OTP Verifications", value: "890", trend: "+24%" },
  ];

  const [filter, setFilter] = useState("24h");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 3;

  const filtered = allLogs.filter(
    (l) =>
      l.doctor.toLowerCase().includes(search.toLowerCase()) ||
      l.patient.toLowerCase().includes(search.toLowerCase()) ||
      l.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / pageSize);

  const visibleLogs = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  // ---------------- BUTTON HANDLERS ----------------

  const handleExport = () => {
    alert("Downloading CSV...");
  };

  const handleFilter = (val) => {
    setFilter(val);
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-end mb-4 animate-fade-in-up">

        <div>
          <span className="badge badge-soft bg-soft-blue mb-2">Admin Portal</span>
          <h3 className="fw-bold mb-1">Dashboard Overview</h3>
          <p className="text-muted small mb-0">Monitor system access and security logs.</p>
        </div>

        <div className="d-flex gap-2">

          <div className="dropdown">
            <button
              className="btn btn-white glass-card btn-sm dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              Last {filter}
            </button>

            <ul className="dropdown-menu shadow-lg border-0 rounded-3">
              {["24h", "7d", "30d"].map((f) => (
                <li key={f}>
                  <button
                    className="dropdown-item small"
                    onClick={() => handleFilter(f)}
                  >
                    Last {f}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleExport}
            className="btn btn-brand btn-sm"
          >
            Export Logs
          </button>

        </div>

      </div>

      {/* STATS */}
      <div className="row g-4 mb-4">

        {stats.map((s, i) => (
          <div key={i} className={`col-md-3 animate-fade-in-up delay-${(i + 1) * 100}`}>

            <div className="glass-card p-4 h-100 position-relative overflow-hidden">
              <div className="position-absolute top-0 end-0 p-3 opacity-10 display-4">
                📊
              </div>
              <div className="text-muted small fw-bold text-uppercase tracking-wider">
                {s.title}
              </div>

              <h2 className="fw-bold mb-0 mt-2">
                {s.value}
              </h2>

              <small className={`fw-semibold ${s.trend.includes('+') ? 'text-success' : 'text-danger'}`}>
                {s.trend} <span className="text-muted fw-normal">vs last week</span>
              </small>

            </div>

          </div>
        ))}

      </div>

      {/* ACTIVITY TABLE */}
      <div className="glass-card p-4 animate-fade-in-up delay-300">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h5 className="fw-bold mb-0">
            Recent Audit Logs
          </h5>

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search logs..."
            className="form-control form-control-sm w-25"
          />

        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover">

            <thead className="table-light">
              <tr>
                <th className="text-muted small text-uppercase">Doctor</th>
                <th className="text-muted small text-uppercase">Patient</th>
                <th className="text-muted small text-uppercase">Category</th>
                <th className="text-muted small text-uppercase">Timestamp</th>
                <th className="text-muted small text-uppercase">Status</th>
                <th />
              </tr>
            </thead>

            <tbody>

              {visibleLogs.map((r) => (
                <tr key={r.id}>

                  <td className="fw-semibold">{r.doctor}</td>
                  <td>{r.patient}</td>

                  <td>
                    <span className="badge badge-soft bg-soft-purple text-brand">
                      {r.category}
                    </span>
                  </td>

                  <td className="text-muted small">{r.time}</td>

                  <td>
                    <span
                      className={`badge badge-soft ${r.status === "Viewed"
                          ? "bg-soft-green text-success"
                          : "bg-soft-pink text-danger"
                        }`}
                    >
                      {r.status}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        navigate(`/admin/users/${r.id}`)
                      }
                      className="btn btn-sm btn-light rounded-circle"
                    >
                      ➝
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

        {/* PAGINATION */}
        <div className="d-flex justify-content-end gap-2 mt-3">

          <button
            className="btn btn-light btn-sm"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`btn btn-sm ${page === i + 1
                  ? "btn-brand text-white"
                  : "btn-light"
                }`}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="btn btn-light btn-sm"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}
