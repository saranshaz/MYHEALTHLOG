import { useParams, useNavigate } from "react-router-dom";

export default function PatientRecordDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  return (
    <div className="container py-4">

      {/* BREADCRUMB */}
      <div className="small text-muted mb-3">
        <span
          role="button"
          className="text-primary"
          onClick={() =>
            navigate("/patient/history")
          }
        >
          Medical Records
        </span>{" "}
        / {record.title}
      </div>

      {/* TITLE ROW */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h4 className="fw-bold mb-1">
            {record.title}
            <span className="badge bg-primary-subtle text-primary ms-2">
              {record.type.toUpperCase()}
            </span>
          </h4>

          <div className="text-muted small">
            📅 {record.date}
          </div>
        </div>

        <div className="d-flex gap-2">

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() =>
              alert("Edit clicked ✏️")
            }
          >
            Edit
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() =>
              alert("Delete clicked 🗑️")
            }
          >
            Delete
          </button>

        </div>

      </div>

      {/* INFO GRID */}
      <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

        <div className="row text-sm">

          <div className="col-md-4 border-end">
            <div className="small text-muted">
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
            <div className="small text-muted">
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
            <div className="small text-muted">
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

        <div className="d-flex justify-content-between mb-2">

          <h6 className="fw-semibold">
            Attached Documents
          </h6>

          <button
            className="btn btn-link btn-sm"
            onClick={() =>
              alert("Add file 📎")
            }
          >
            + Add File
          </button>

        </div>

        <div className="d-flex gap-3">

          {record.attachments.map(
            (doc, i) => (
              <div
                key={i}
                className="border rounded-3 px-3 py-2 d-flex align-items-center gap-2"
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
            )
          )}

        </div>

      </div>

      {/* SHARE BANNER */}
      <div className="bg-primary-subtle rounded-4 p-4 d-flex justify-content-between align-items-center">

        <div>
          <div className="fw-semibold">
            Need to share this record?
          </div>
          <div className="small text-muted">
            Export or generate secure
            sharing link.
          </div>
        </div>

        <button
          onClick={() =>
            alert("Print clicked 🖨️")
          }
          className="btn btn-brand"
        >
          Print Record
        </button>

      </div>

    </div>
  );
}
