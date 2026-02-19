import { useState } from "react";

export default function PatientAddRecord() {
  const [recordType, setRecordType] = useState("Checkup");
  const [file, setFile] = useState(null);

  const recordTypes = ["Checkup", "Illness", "Vaccination", "Other"];

  const handleSave = () => {
    if (!file) {
      alert("Attach a document before saving 📄");
      return;
    }

    alert(`Record saved (${recordType}) ✅`);
  };

  return (
    <div
      className="bg-white rounded-4 shadow-sm p-5 mx-auto"
      style={{ maxWidth: 720 }}
    >

      {/* HEADER */}
      <h4 className="fw-bold mb-1">Add New Medical Record</h4>
      <p className="text-muted mb-4">
        Log a doctor visit, illness, vaccination, or checkup.
      </p>

      {/* RECORD TYPE */}
      <div className="mb-4">
        <label className="form-label fw-semibold">
          Record Type
        </label>

        <div className="d-flex gap-2 flex-wrap">
          {recordTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setRecordType(type)}
              className={`btn btn-sm rounded-pill px-3 ${
                recordType === type
                  ? "btn-brand"
                  : "btn-outline-secondary"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* RECORD TITLE */}
      <div className="mb-3">
        <label className="form-label small">
          Record Title
        </label>
        <input
          className="form-control"
          placeholder="e.g. Annual Physical Exam"
        />
      </div>

      {/* DOCTOR + DATE */}
      <div className="row g-3 mb-3">

        <div className="col-md-6">
          <label className="form-label small">
            Doctor / Hospital Name
          </label>
          <input
            className="form-control"
            placeholder="Dr. Smith"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label small">
            Date of Visit
          </label>
          <input type="date" className="form-control" />
        </div>

      </div>

      {/* NOTES */}
      <div className="mb-4">
        <label className="form-label small">
          Notes / Description
        </label>
        <textarea
          rows="3"
          className="form-control"
          placeholder="Add details about symptoms, prescriptions, or follow-up instructions..."
        />
      </div>

      {/* FILE UPLOAD */}
      <div className="mb-4">

        <label className="form-label fw-semibold">
          Attach supporting document
        </label>

        <div className="border border-dashed rounded-4 p-4 text-center">

          <input
            type="file"
            hidden
            id="recordUpload"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <label
            htmlFor="recordUpload"
            className="text-primary fw-medium"
            style={{ cursor: "pointer" }}
          >
            {file
              ? file.name
              : "Click to upload or drag & drop"}
          </label>

          <p className="small text-muted mt-2">
            PDF, PNG, JPG • Max 10MB
          </p>

        </div>

      </div>

      {/* ACTIONS */}
      <div className="d-flex justify-content-end gap-3">

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => window.history.back()}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="btn btn-brand px-4"
        >
          Save Record
        </button>

      </div>

    </div>
  );
}
