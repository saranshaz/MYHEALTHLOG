import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useNotification } from "../../components/NotificationSystem";

export default function PatientUpload() {
  const navigate = useNavigate();
  const { notify } = useNotification();

  const [files, setFiles] = useState([]);
  const [hospitalName, setHospitalName] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ledgers = [
    {
      id: 1,
      title: "Blood Test Report",
      hospital: "City General Hospital",
      color: "bg-primary-subtle border-primary",
    },
    {
      id: 2,
      title: "Dental Prescription",
      hospital: "Smile Care Clinic",
      color: "bg-success-subtle border-success",
    },
    {
      id: 3,
      title: "Vaccination Card",
      hospital: "University Health Center",
      color: "bg-warning-subtle border-warning",
    },
    {
      id: 4,
      title: "X-Ray Right Ankle",
      hospital: "Sports Medical Clinic",
      color: "bg-info-subtle border-info",
    },
    {
      id: 5,
      title: "MRI Scan Brain",
      hospital: "Neurology Institute",
      color: "bg-danger-subtle border-danger",
    },
  ];

  const isValid = files.length > 0 && hospitalName.trim() !== "" && visitDate !== "";

  const handleUpload = () => {
    if (!isValid) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      notify.success("Document uploaded successfully! 🎉");

      // Reset form
      setFiles([]);
      setHospitalName("");
      setVisitDate("");
      setNotes("");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="container py-4 animate-fade-in-up">

      {/* HEADER */}
      <div className="mb-4">
        <h4 className="fw-bold">Upload Medical Documents</h4>
        <p className="text-muted">
          Securely store prescriptions, lab reports, and vaccination history.
        </p>
      </div>

      <div className="row g-4">

        {/* LEFT PANEL - UNIFIED FORM */}
        <div className="col-lg-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">

            <h5 className="fw-bold mb-4">Add New Health Record</h5>

            <div className="d-grid gap-4">

              {/* 1. FILE UPLOAD */}
              <div>
                <label className="form-label fw-semibold small text-uppercase text-muted letter-spacing-1">
                  Upload Document <span className="text-danger">*</span>
                </label>
                <div className={`border border-2 border-dashed rounded-3 p-4 text-center transition-all ${files.length ? 'bg-brand-subtle border-brand' : 'bg-light border-light-subtle hover-border-brand'}`}>
                  <input
                    type="file"
                    multiple
                    id="fileUpload"
                    className="d-none"
                    onChange={(e) => setFiles([...e.target.files])}
                  />
                  <label htmlFor="fileUpload" className="w-100 cursor-pointer">
                    {files.length > 0 ? (
                      <div>
                        <div className="text-brand fw-bold mb-1">
                          {files.length} file(s) selected
                        </div>
                        <div className="small text-muted text-truncate" style={{ maxWidth: '200px', margin: '0 auto' }}>
                          {files[0].name} {files.length > 1 && `+ ${files.length - 1} more`}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="display-6 mb-2">📄</div>
                        <div className="fw-semibold text-dark">Click to select file</div>
                        <div className="extra-small text-muted">PDF, JPG, PNG (Max 10MB)</div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* 2. RECORD DETAILS */}
              <div>
                <label className="form-label fw-semibold small text-uppercase text-muted letter-spacing-1">
                  Record Details
                </label>

                <div className="mb-3">
                  <input
                    required
                    placeholder="Hospital / Clinic Name *"
                    className="form-control form-control-lg bg-light border-0 fs-6"
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <input
                    required
                    type="date"
                    className="form-control form-control-lg bg-light border-0 fs-6 text-muted"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                  />
                </div>

                <div>
                  <textarea
                    rows="3"
                    placeholder="Add optional notes about this record..."
                    className="form-control bg-light border-0 fs-6"
                    style={{ resize: 'none' }}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* 3. SUBMIT BUTTON */}
              <button
                onClick={handleUpload}
                disabled={!isValid || isSubmitting}
                className="btn btn-brand w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <span>💾</span> Save & Upload Document
                  </>
                )}
              </button>

            </div>
          </div>
        </div>

        {/* RIGHT LEDGERS */}
        <div className="col-lg-7">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold mb-0 text-muted text-uppercase letter-spacing-1">
              Recent Health Ledger
            </h6>

            <select className="form-select form-select-sm w-auto border-0 bg-light fw-semibold text-muted rounded-pill px-3 pe-5 shadow-none">
              <option>Sort by Date</option>
              <option>Newest</option>
              <option>Oldest</option>
            </select>
          </div>

          <div className="row g-3">
            {ledgers.map((l) => (
              <div key={l.id} className="col-md-6">
                <div
                  onClick={() => navigate(`/patient/upload/${l.id}`)}
                  className={`card h-100 border-0 rounded-4 shadow-sm p-3 transition-hover hover-translate-up cursor-pointer position-relative overflow-hidden`}
                >
                  <div className={`position-absolute top-0 start-0 w-1 h-100 ${l.color.replace('bg-', 'bg-').split(' ')[0].replace('-subtle', '')}`}></div>

                  <div className="ps-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className={`rounded-circle p-2 ${l.color} bg-opacity-50`}>
                        <span className="fs-5">
                          {l.title.includes("Test") ? "🩸" :
                            l.title.includes("Prescription") ? "💊" :
                              l.title.includes("Vaccination") ? "💉" :
                                "🩺"}
                        </span>
                      </div>
                      <span className="text-muted small">Oct 12</span>
                    </div>

                    <h6 className="fw-bold text-dark mb-1 text-truncate" title={l.title}>
                      {l.title}
                    </h6>
                    <p className="small text-muted mb-0 text-truncate">
                      {l.hospital}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
