import { useNavigate, useParams } from "react-router-dom";
import { useNotification } from "../../components/NotificationSystem";

export default function PatientLedgerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();

  // MOCK DATA STORE
  // In a real app, this would be fetched from an API
  const MOCK_LEDGERS = {
    1: {
      hospital: "City General Hospital",
      title: "Blood Test Report",
      type: "Lab Report",
      date: "Oct 12, 2023",
      uploaded: "Oct 13, 2023",
      doctor: "Dr. A. Sharma",
      department: "Pathology",
      files: [
        { name: "CBC_Report_Final.pdf", size: "1.2 MB", type: "pdf" },
        { name: "Invoice_#8921.png", size: "420 KB", type: "image" },
      ],
      rows: [
        { test: "Hemoglobin", value: "13.5", unit: "g/dL", range: "13–17" },
        { test: "WBC Count", value: "6.2", unit: "x10^9/L", range: "4–11" },
        { test: "Platelets", value: "245", unit: "x10^9/L", range: "150–400" },
        { test: "Blood Sugar (F)", value: "92", unit: "mg/dL", range: "70–110" },
      ],
    },
    2: {
      hospital: "Smile Care Clinic",
      title: "Dental Prescription",
      type: "Prescription",
      date: "Sep 15, 2023",
      uploaded: "Sep 15, 2023",
      doctor: "Dr. P. Patel",
      department: "Dentistry",
      files: [
        { name: "Prescription_Rx.pdf", size: "850 KB", type: "pdf" },
      ],
      rows: [
        { test: "Diagnosis", value: "Root Canal Treatment", unit: "-", range: "-" },
        { test: "Medication", value: "Amoxycillin 500mg", unit: "1-0-1", range: "5 Days" },
        { test: "Medication", value: "Painkiller SOS", unit: "SOS", range: "-" },
      ],
    },
    3: {
      hospital: "University Health Center",
      title: "Vaccination Card",
      type: "Immunization",
      date: "Aug 05, 2023",
      uploaded: "Aug 06, 2023",
      doctor: "Nrs. Joy",
      department: "General Medicine",
      files: [
        { name: "Vaccine_Cert.pdf", size: "1.5 MB", type: "pdf" },
      ],
      rows: [
        { test: "Vaccine", value: "Influenza Shot", unit: "Dose 1", range: "-" },
        { test: "Batch No", value: "Vax-9921", unit: "-", range: "-" },
        { test: "Next Due", value: "Aug 05, 2024", unit: "Date", range: "-" },
      ],
    },
    4: {
      hospital: "Sports Medical Clinic",
      title: "X-Ray Right Ankle",
      type: "Imaging",
      date: "Jul 20, 2023",
      uploaded: "Jul 21, 2023",
      doctor: "Dr. K. Lee",
      department: "Orthopedics",
      files: [
        { name: "Ankle_XR_View1.jpg", size: "2.8 MB", type: "image" },
        { name: "Radiologist_Report.pdf", size: "1.1 MB", type: "pdf" },
      ],
      rows: [
        { test: "Region", value: "Right Ankle", unit: "-", range: "-" },
        { test: "Findings", value: "No fractures seen", unit: "Normal", range: "-" },
        { test: "Recommendation", value: "Rest & Ice", unit: "2 Weeks", range: "-" },
      ],
    },
  };

  const ledger = MOCK_LEDGERS[id];

  if (!ledger) {
    return (
      <div className="container py-5 text-center animate-fade-in-up">
        <div className="bg-white rounded-4 shadow-sm p-5" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="display-1 text-muted mb-3">😕</div>
          <h4 className="fw-bold mb-3">Record Not Found</h4>
          <p className="text-muted mb-4">The medical record you are looking for does not exist or has been removed.</p>
          <button
            onClick={() => navigate("/patient/upload")}
            className="btn btn-brand rounded-pill px-5 py-2 fw-bold shadow-sm"
          >
            Back to Uploads
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this record globally? This action cannot be undone.")) {
      notify?.success("Record deleted successfully (Mock Action)");
      navigate("/patient/upload");
    }
  };

  const handleDownload = (filename) => {
    notify?.info(`Downloading ${filename}...`);
  };

  return (
    <div className="container py-4 animate-fade-in-up">

      {/* BACK */}
      <button
        onClick={() => navigate("/patient/upload")}
        className="btn btn-link text-decoration-none fw-semibold mb-4 ps-0 text-muted hover-text-brand"
      >
        ← Back to Uploads
      </button>

      <div className="row g-4">

        {/* LEFT MAIN CONTENT */}
        <div className="col-lg-8">

          {/* HEADER CARD */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4 position-relative overflow-hidden">
            {/* Decorative Background Blob */}
            <div
              className="position-absolute top-0 end-0 p-5 bg-gradient-brand opacity-10 rounded-circle"
              style={{ width: '200px', height: '200px', transform: 'translate(30%, -30%)', filter: 'blur(40px)' }}
            ></div>

            <div className="position-relative z-1">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <h6 className="text-muted small text-uppercase fw-bold letter-spacing-1 mb-1 opacity-75">
                    {ledger.hospital}
                  </h6>
                  <h2 className="fw-bold mb-0 text-dark">
                    {ledger.title}
                  </h2>
                </div>
                <span className={`badge rounded-pill px-3 py-2 fw-bold shadow-sm ${ledger.type === 'Lab Report' ? 'bg-primary-subtle text-primary' :
                    ledger.type === 'Prescription' ? 'bg-success-subtle text-success' :
                      ledger.type === 'Immunization' ? 'bg-warning-subtle text-warning-emphasis' :
                        'bg-info-subtle text-info-emphasis'
                  }`}>
                  {ledger.type}
                </span>
              </div>

              <div className="d-flex flex-wrap gap-4 mt-4 pt-3 border-top">
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-light rounded-circle p-2 text-muted">📅</div>
                  <div>
                    <div className="extra-small text-muted fw-bold text-uppercase">Date</div>
                    <div className="fw-semibold text-dark small">{ledger.date}</div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div className="bg-light rounded-circle p-2 text-muted">👨‍⚕️</div>
                  <div>
                    <div className="extra-small text-muted fw-bold text-uppercase">Doctor</div>
                    <div className="fw-semibold text-dark small">{ledger.doctor}</div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div className="bg-light rounded-circle p-2 text-muted">🏥</div>
                  <div>
                    <div className="extra-small text-muted fw-bold text-uppercase">Department</div>
                    <div className="fw-semibold text-dark small">{ledger.department}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CLINICAL DATA TABLE */}
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <span className="bg-brand-subtle text-brand p-1 rounded-2 fs-6">📊</span>
              Clinical Findings
            </h5>

            {ledger.rows.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="small text-muted text-uppercase bg-light rounded-3">
                    <tr>
                      <th className="py-3 ps-3 rounded-start border-0 fw-bold">Test / Parameter</th>
                      <th className="py-3 border-0 fw-bold">Result</th>
                      <th className="py-3 border-0 fw-bold">Unit</th>
                      <th className="py-3 pe-3 rounded-end border-0 fw-bold">Ref. Range</th>
                    </tr>
                  </thead>
                  <tbody className="border-top-0">
                    {ledger.rows.map((row, i) => (
                      <tr key={i}>
                        <td className="fw-semibold ps-3 py-3 text-dark border-bottom-0">
                          {row.test}
                        </td>
                        <td className="py-3 text-brand fw-bold border-bottom-0">{row.value}</td>
                        <td className="py-3 text-muted small border-bottom-0 fw-medium">{row.unit}</td>
                        <td className="py-3 pe-3 text-muted small border-bottom-0">{row.range}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-4 text-center bg-light rounded-3 border border-dashed">
                <p className="text-muted mb-0 small">No specific data points extracted for this record.</p>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-lg-4">

          {/* ACTIONS */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h6 className="fw-bold mb-3">Quick Actions</h6>
            <div className="d-grid gap-2">
              <button
                onClick={() => notify?.success("Link copied! Anyone with this link can view this record.")}
                className="btn btn-outline-primary fw-semibold py-2 d-flex align-items-center justify-content-center gap-2"
              >
                <span>🔗</span> Share Record
              </button>
              <button
                onClick={() => window.print()}
                className="btn btn-outline-dark fw-semibold py-2 d-flex align-items-center justify-content-center gap-2"
              >
                <span>🖨️</span> Print Report
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-outline-danger fw-semibold py-2 d-flex align-items-center justify-content-center gap-2"
              >
                <span>🗑️</span> Delete
              </button>
            </div>
          </div>

          {/* FILES ATTACHMENT */}
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h6 className="fw-bold mb-3 d-flex justify-content-between align-items-center">
              <span>Attached Files</span>
              <span className="badge bg-light text-dark rounded-pill border">{ledger.files.length}</span>
            </h6>

            <div className="d-flex flex-column gap-3">
              {ledger.files.map((f, i) => (
                <div key={i} className="border rounded-3 p-3 transition-hover hover-bg-light group-hover">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div className="d-flex align-items-center gap-3">
                      <div className={`p-2 rounded-2 ${f.type === 'pdf' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'}`}>
                        {f.type === 'pdf' ?
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z" /><path d="M4.603 14.087a.81.81 0 0 1-.438-.42c-.195-.388-.13-.776.08-1.102.198-.307.526-.568.897-.787a7.68 7.68 0 0 1 3.798-.861c.296 0 .586.011.87.034.238-.387.456-.84.62-1.353.165-.515.228-1.022.186-1.503-.095-.694-.28-1.29-.654-1.638-.346-.324-.76-.407-1.157-.183-.34.19-.517.514-.543.902-.036.56.255 1.348.686 2.052.285.45.65.86.992 1.205-.17.387-.336.75-.494 1.102a11.53 11.53 0 0 1-1.996.969 5.8 5.8 0 0 1-1.428.385zM6.676 7.685a.99.99 0 0 1 .316.594c.052.232.016.488-.112.723-.19.349-.49.524-.803.524-.26 0-.5-.078-.694-.226-.23-.174-.325-.417-.306-.67.034-.469.346-1.25.968-1.782.261-.223.498-.372.631-.463zM8.32 4.162c.159.208.232.493.189.789-.048.24-.136.425-.23.542-.09.112-.178.163-.263.185-.098.026-.217.01-.328-.05a.73.73 0 0 1-.22-.193c-.115-.157-.167-.34-.146-.496.03-.225.132-.416.353-.556.162-.102.404-.15.645-.062zM7.535 6.74c.036-.33.109-.64.208-.926.248.33.513.633.795.91-.32.083-.655.14-.99.16l-.013-.144zm4.253 6.558c-.244.156-.566.19-.854.048-.27-.133-.48-.424-.543-.816a11.1 11.1 0 0 1-.059-.575c.42.126.855.204 1.285.228.435.024.846-.038 1.102-.184.228-.13.364-.316.368-.52.003-.17-.076-.285-.183-.342-.14-.075-.47-.074-1.01.076-.397.112-.79.31-1.144.577l-.145.109c-.193.366-.41.72-.656 1.055-.164-.047-.35-.083-.555-.104a6.43 6.43 0 0 1-1.602-.278 8.04 8.04 0 0 0-.825 1.55c-.092.368-.07.728.093.996.183.303.545.438.932.413.414-.027.817-.233 1.157-.597.288-.309.524-.666.702-1.053.488.223.958.338 1.293.338.28 0 .524-.076.67-.184z" /></svg>
                          :
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" /><path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" /></svg>
                        }
                      </div>
                      <div style={{ maxWidth: '140px' }}>
                        <div className="fw-semibold text-dark text-truncate small" title={f.name}>
                          {f.name}
                        </div>
                        <div className="text-muted extra-small">
                          {f.size}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(f.name)}
                    className="btn btn-sm btn-light w-100 fw-semibold text-dark border-0 mt-2"
                  >
                    Download File
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* METADATA */}
          <div className="mt-4 px-3">
            <p className="text-muted extra-small text-center mb-0 opacity-75">
              Record ID: <span className="font-monospace">#{id.padStart(6, '0')}</span> • Verified by {ledger.hospital}
              <br />
              Last synced: {ledger.uploaded}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
