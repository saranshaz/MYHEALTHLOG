import { useState, useMemo } from "react";

export default function AdminAuditLogs() {

  const [filters, setFilters] = useState({
    doctor: "",
    patient: "",
    token: "",
    status: "Any Status",
  });

  const [page, setPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState(null);

  const PER_PAGE = 5;

  /* ---------------- MOCK DATA (BIG LIST) ---------------- */

  const logs = useMemo(() => {
    const doctors = [
      "Dr. Sarah Mitchell",
      "Dr. John Williams",
      "Dr. Alan Lee",
      "Robert K. (Nurse)",
      "Dr. Brown",
    ];

    const patients = [
      "James Anderson",
      "Emily Carter",
      "Michael Chen",
      "Thomas Miller",
      "Alice Johnson",
    ];

    const actions = ["VIEW", "DOWNLOAD", "PRINT"];
    const results = ["Success", "Denied"];

    return Array.from({ length: 32 }).map((_, i) => ({
      id: i + 1,
      time: `Oct 24, 2023 1${i % 10}:2${i % 6}:05`,
      doctor: doctors[i % doctors.length],
      patient: patients[i % patients.length],
      record: `#REC-${88000 + i}-X`,
      action: actions[i % actions.length],
      ip: `192.168.${i % 50}.${i}`,
      result: results[i % results.length],
    }));
  }, []);

  /* ---------------- FILTER ---------------- */

  const filteredLogs = logs.filter((l) => {
    return (
      l.doctor.toLowerCase().includes(filters.doctor.toLowerCase()) &&
      l.patient.toLowerCase().includes(filters.patient.toLowerCase()) &&
      l.record.toLowerCase().includes(filters.token.toLowerCase()) &&
      (filters.status === "Any Status" || l.result === filters.status)
    );
  });

  const totalPages = Math.ceil(filteredLogs.length / PER_PAGE);

  const visibleLogs = filteredLogs.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  /* ---------------- ACTION HANDLERS ---------------- */

  const handleAction = (log) => {
    if (log.action === "VIEW") setSelectedLog(log);

    if (log.action === "DOWNLOAD") {
      const blob = new Blob(["Downloaded Record"]);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${log.record}.txt`;
      link.click();
    }

    if (log.action === "PRINT") window.print();
  };

  /* ---------------- EXPORT ---------------- */

  const exportCSV = () => {
    const csv = filteredLogs.map(
      (l) =>
        `${l.time},${l.doctor},${l.patient},${l.record},${l.action},${l.ip},${l.result}`
    );

    const blob = new Blob([csv.join("\n")], {
      type: "text/csv",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "audit-logs.csv";
    link.click();
  };

  const exportPDF = () => {
    const blob = new Blob(["PDF export coming soon"]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "audit-logs.pdf";
    link.click();
  };

  return (
    <div className="container-fluid py-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between mb-4">

        <div>
          <h4 className="fw-bold">Audit Logs</h4>
          <p className="text-muted mb-0">
            Monitor healthcare record access and system activity.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary rounded-pill"
            onClick={exportCSV}
          >
            Export CSV
          </button>

          <button
            className="btn btn-primary rounded-pill"
            onClick={exportPDF}
          >
            Export PDF
          </button>
        </div>

      </div>

      {/* FILTER */}
      <div className="bg-white p-4 rounded-4 shadow-sm mb-4">

        <h6 className="fw-semibold mb-3">
          Filter Activity Logs
        </h6>

        <div className="row g-3">

          <div className="col-md">
            <input
              className="form-control"
              placeholder="Doctor name"
              onChange={(e) =>
                setFilters({ ...filters, doctor: e.target.value })
              }
            />
          </div>

          <div className="col-md">
            <input
              className="form-control"
              placeholder="Patient name"
              onChange={(e) =>
                setFilters({ ...filters, patient: e.target.value })
              }
            />
          </div>

          <div className="col-md">
            <input
              className="form-control"
              placeholder="Token ID"
              onChange={(e) =>
                setFilters({ ...filters, token: e.target.value })
              }
            />
          </div>

          <div className="col-md">
            <select
              className="form-select"
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
            >
              <option>Any Status</option>
              <option>Success</option>
              <option>Denied</option>
            </select>
          </div>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-4 shadow-sm p-4">

        <div className="table-responsive">

          <table className="table align-middle">

            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Doctor</th>
                <th>Patient</th>
                <th>Record</th>
                <th>Action</th>
                <th>IP</th>
                <th>Result</th>
              </tr>
            </thead>

            <tbody>

              {visibleLogs.map((l) => (

                <tr key={l.id}>

                  <td>{l.time}</td>
                  <td>{l.doctor}</td>
                  <td>{l.patient}</td>

                  <td className="text-primary">
                    {l.record}
                  </td>

                  <td>
                    <button
                      className={`btn btn-sm rounded-pill ${
                        l.action === "VIEW"
                          ? "btn-outline-primary"
                          : l.action === "DOWNLOAD"
                          ? "btn-outline-success"
                          : "btn-outline-warning"
                      }`}
                      onClick={() => handleAction(l)}
                    >
                      {l.action}
                    </button>
                  </td>

                  <td>{l.ip}</td>

                  <td>
                    <span
                      className={`badge ${
                        l.result === "Success"
                          ? "bg-success-subtle text-success"
                          : "bg-danger-subtle text-danger"
                      }`}
                    >
                      {l.result}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="d-flex justify-content-between mt-3">

          <small className="text-muted">
            Showing {(page - 1) * PER_PAGE + 1} to{" "}
            {Math.min(page * PER_PAGE, filteredLogs.length)} of{" "}
            {filteredLogs.length} results
          </small>

          <div className="d-flex gap-2">

            <button
              className="btn btn-light"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              ‹
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`btn ${
                  page === i + 1
                    ? "btn-primary"
                    : "btn-light"
                }`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn btn-light"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              ›
            </button>

          </div>

        </div>

      </div>

      {/* VIEW MODAL */}
      {selectedLog && (
        <div className="modal fade show d-block bg-dark bg-opacity-50">

          <div className="modal-dialog modal-dialog-centered">

            <div className="modal-content rounded-4 p-4">

              <h5 className="fw-bold mb-3">
                Audit Log Details
              </h5>

              <p><b>Doctor:</b> {selectedLog.doctor}</p>
              <p><b>Patient:</b> {selectedLog.patient}</p>
              <p><b>Record:</b> {selectedLog.record}</p>
              <p><b>IP:</b> {selectedLog.ip}</p>
              <p><b>Status:</b> {selectedLog.result}</p>

              <div className="text-end">

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedLog(null)}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
