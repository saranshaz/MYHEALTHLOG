import { useState } from "react";

export default function ShareRecordsModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState([]);
  const [days, setDays] = useState(7);

  const records = [
    "Annual Flu Shot",
    "Physical for Varsity Soccer",
    "Strep Throat Diagnosis",
    "Dental Cleaning",
  ];

  const toggleRecord = (r) => {
    setSelected((prev) =>
      prev.includes(r)
        ? prev.filter((x) => x !== r)
        : [...prev, r]
    );
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center"
      style={{ zIndex: 1055 }}
    >
      <div
        className="bg-white rounded-4 shadow-lg p-4 w-100"
        style={{ maxWidth: 420 }}
      >

        {/* CLOSE */}
        <div className="text-end">
          <button
            className="btn-close"
            onClick={onClose}
          />
        </div>

        {/* ---------- STEP 1 ---------- */}
        {step === 1 && (
          <>
            <h6 className="fw-bold mb-3">
              Select Records to Share
            </h6>

            <div className="d-flex flex-column gap-2 mb-3">

              {records.map((r) => (
                <div
                  key={r}
                  onClick={() => toggleRecord(r)}
                  className={`border rounded-3 px-3 py-2 d-flex justify-content-between align-items-center ${
                    selected.includes(r)
                      ? "border-primary bg-primary-subtle"
                      : ""
                  }`}
                  style={{ cursor: "pointer" }}
                >
                  <span>{r}</span>
                  {selected.includes(r) && "✓"}
                </div>
              ))}

            </div>

            <button
              disabled={!selected.length}
              onClick={() => setStep(2)}
              className="btn btn-brand w-100"
            >
              Continue
            </button>
          </>
        )}

        {/* ---------- STEP 2 ---------- */}
        {step === 2 && (
          <>
            <h6 className="fw-bold mb-3">
              Configure Sharing
            </h6>

            <div className="mb-3">
              <label className="form-label small">
                Expiration
              </label>
              <select
                value={days}
                onChange={(e) =>
                  setDays(e.target.value)
                }
                className="form-select"
              >
                <option value={1}>1 day</option>
                <option value={7}>7 days</option>
                <option value={30}>30 days</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small">
                Selected Records
              </label>
              <ul className="small mb-0">
                {selected.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="d-flex gap-2">
              <button
                onClick={() => setStep(1)}
                className="btn btn-outline-secondary w-50"
              >
                Back
              </button>

              <button
                onClick={() => setStep(3)}
                className="btn btn-brand w-50"
              >
                Generate Link
              </button>
            </div>
          </>
        )}

        {/* ---------- STEP 3 ---------- */}
        {step === 3 && (
          <>
            <div className="text-center">

              <div
                className="rounded-circle bg-success-subtle text-success d-inline-flex justify-content-center align-items-center mb-3"
                style={{ width: 50, height: 50 }}
              >
                ✓
              </div>

              <h6 className="fw-bold">
                Secure Link Generated!
              </h6>

              <p className="small text-muted">
                Share this link with your doctor.
              </p>

              <input
                value="https://myhealthlog.app/share/abc123"
                readOnly
                className="form-control mb-3"
              />

              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    "https://myhealthlog.app/share/abc123"
                  );
                  alert("Link copied 📋");
                }}
                className="btn btn-brand w-100 mb-2"
              >
                Copy Link
              </button>

              <button
                onClick={onClose}
                className="btn btn-link w-100"
              >
                Close
              </button>

            </div>
          </>
        )}

      </div>
    </div>
  );
}
