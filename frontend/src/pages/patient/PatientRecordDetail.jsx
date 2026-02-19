import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import ShareRecordsModal from "./ShareRecordsModal";

export default function PatientRecordDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [showShare, setShowShare] = useState(false);

  const record = {
    title: "Annual Flu Shot",
    type: "Vaccination",
    date: "Oct 12, 2023",
    physician: "Dr. Sarah Johnson",
    specialty: "Family Medicine",
    facility: "Central General Hospital",
    address: "Main Campus, Unit 4B",
    visitTime: "09:30 AM EST",
    notes: {
      diagnosis:
        "Encounter for immunization (Z23). Administered Flucelvax Quadrivalent (Preservative-free) 0.5 mL IM into the left deltoid.",
      symptoms:
        "Patient tolerated the procedure well. Observed for 15 minutes post-injection with no immediate adverse reactions.",
    },
    attachments: [
      {
        name: "Vaccination_Report.pdf",
        size: "1.2 MB",
        date: "Oct 12, 2023",
      },
      {
        name: "Receipt.png",
        size: "450 KB",
        date: "Oct 12, 2023",
      },
    ],
  };

  const handleDelete = () => {
    if (confirm("Delete this record permanently?")) {
      navigate("/patient/history");
    }
  };

  return (
    <>
      <div className="container py-4">

        {/* BREADCRUMB */}
        <div className="small text-muted mb-3">
          <span
            role="button"
            className="text-primary"
            onClick={() => navigate("/patient/history")}
          >
            Medical Records
          </span>{" "}
          /{" "}
          <span className="fw-medium">{record.title}</span>
        </div>

        {/* TITLE BAR */}
        <div className="d-flex justify-content-between align-items-start mb-4">

          <div>
            <h3 className="fw-bold mb-1">
              {record.title}
              <span className="badge bg-primary-subtle text-primary ms-2 text-uppercase">
                {record.type}
              </span>
            </h3>

            <div className="text-muted small">
              📅 {record.date}
            </div>
          </div>

          <div className="d-flex gap-2">

            <button
              className="btn btn-outline-secondary btn-sm px-3"
              onClick={() =>
                navigate(`/patient/records?id=${id}`)
              }
            >
              ✏ Edit
            </button>

            <button
              className="btn btn-outline-danger btn-sm px-3"
              onClick={handleDelete}
            >
              🗑 Delete
            </button>

          </div>

        </div>

        {/* INFO STRIP */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

          <div className="row">

            <div className="col-md-4 border-end">
              <div className="text-muted small mb-1">
                PHYSICIAN
              </div>
              <div className="fw-semibold">
                {record.physician}
              </div>
              <div className="small text-muted">
                {record.specialty}
              </div>
            </div>

            <div className="col-md-4 border-end">
              <div className="text-muted small mb-1">
                FACILITY
              </div>
              <div className="fw-semibold">
                {record.facility}
              </div>
              <div className="small text-muted">
                {record.address}
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-muted small mb-1">
                VISIT DATE
              </div>
              <div className="fw-semibold">
                {record.date}
              </div>
              <div className="small text-muted">
                {record.visitTime}
              </div>
            </div>

          </div>

        </div>

        {/* NOTES */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

          <h6 className="fw-semibold mb-3">
            Clinical Notes
          </h6>

          <p>
            <strong>Diagnosis:</strong>{" "}
            {record.notes.diagnosis}
          </p>

          <p>
            <strong>Symptoms/Observations:</strong>{" "}
            {record.notes.symptoms}
          </p>

        </div>

        {/* ATTACHMENTS */}
        <div className="mb-4">

          <div className="d-flex justify-content-between align-items-center mb-2">

            <h6 className="fw-semibold">
              Attached Documents
            </h6>

            <button
              onClick={() =>
                navigate("/patient/upload")
              }
              className="btn btn-link btn-sm"
            >
              + Add File
            </button>

          </div>

          <div className="d-flex gap-3 flex-wrap">

            {record.attachments.map((doc, i) => (
              <div
                key={i}
                onClick={() => alert(`Opening ${doc.name}`)}
                className="border rounded-3 px-3 py-2 d-flex gap-2 align-items-center shadow-sm"
                style={{ cursor: "pointer" }}
              >
                📄

                <div>
                  <div className="fw-medium small">
                    {doc.name}
                  </div>
                  <div className="text-muted small">
                    {doc.size} • {doc.date}
                  </div>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* SHARE STRIP */}
        <div className="bg-primary-subtle rounded-4 p-4 d-flex justify-content-between align-items-center">

          <div>
            <div className="fw-semibold">
              Need to share this record?
            </div>
            <div className="small text-muted">
              Generate a secure link or print PDF.
            </div>
          </div>

          <div className="d-flex gap-2">

            <button
              onClick={() => setShowShare(true)}
              className="btn btn-outline-primary"
            >
              Share
            </button>

            <button
              onClick={() => window.print()}
              className="btn btn-brand"
            >
              🖨 Print Record
            </button>

          </div>

        </div>

      </div>

      {/* SHARE OVERLAY */}
      {showShare && (
        <ShareRecordsModal
          onClose={() => setShowShare(false)}
        />
      )}
    </>
  );
}
