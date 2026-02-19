import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ShareRecordsModal from "./ShareRecordsModal";


export default function PatientHistory() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All");
  const [showShare, setShowShare] = useState(false);

  const recent = [
    {
      id: 1,
      title: "Annual Flu Shot",
      tag: "Vaccination",
      color: "bg-primary-subtle text-primary",
      date: "Oct 3, 2023",
      desc: "Administered at City Clinic. Follow-up required: No",
    },
    {
      id: 2,
      title: "Physical for Varsity Soccer",
      tag: "Checkup",
      color: "bg-success-subtle text-success",
      date: "Aug 15, 2023",
      desc: "Dr. Johnson — Cleared for sports activities",
    },
  ];

  const earlier = [
    {
      id: 3,
      title: "Strep Throat Diagnosis",
      tag: "Illness",
      color: "bg-danger-subtle text-danger",
      date: "Feb 5, 2023",
      desc: "Prescribed antibiotics for 10-day course",
    },
    {
      id: 4,
      title: "Semi-annual Dental Cleaning",
      tag: "Checkup",
      color: "bg-success-subtle text-success",
      date: "Jan 10, 2023",
      desc: "Bright Smiles Dental — No cavities found",
    },
  ];

  const allRecords = [...recent, ...earlier];

  const filteredRecords =
    activeFilter === "All"
      ? allRecords
      : allRecords.filter(
          (r) =>
            r.tag.toLowerCase() ===
            activeFilter.toLowerCase()
        );

  return (
    <>
      <div className="bg-lavender rounded-4 p-5">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-start mb-4">

          <div>
            <h4 className="fw-bold mb-1">
              Medical History
            </h4>

            <p className="text-muted small mb-0">
              Patient: Alex Smith (Student ID: 849211)
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/patient/add-record")
            }
            className="btn btn-brand btn-sm rounded-pill px-3"
          >
            + Add New Record
          </button>

        </div>

        {/* FILTER PILLS */}
        <div className="d-flex gap-2 mb-4">

          {["All", "Checkup", "Vaccination", "Illness"].map(
            (f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`btn btn-sm rounded-pill px-3 ${
                  activeFilter === f
                    ? "btn-dark"
                    : "btn-outline-secondary"
                }`}
              >
                {f}
              </button>
            )
          )}

        </div>

        {/* RECORD LIST */}
        <div className="d-flex flex-column gap-3 mb-5">

          {filteredRecords.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                navigate(
                  `/patient/history/${item.id}`
                )
              }
              className="bg-white rounded-4 shadow-sm px-4 py-3 d-flex justify-content-between align-items-center"
              style={{ cursor: "pointer" }}
            >

              <div className="d-flex gap-3">

                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center ${item.color}`}
                  style={{ width: 38, height: 38 }}
                >
                  ✓
                </div>

                <div>
                  <div className="fw-semibold">
                    {item.title}
                  </div>

                  <div className="small text-muted">
                    {item.tag} • {item.date}
                  </div>

                  <div className="small text-muted">
                    {item.desc}
                  </div>
                </div>

              </div>

              <span className="text-muted fs-5">
                &gt;
              </span>

            </div>
          ))}

        </div>

        {/* FOOTER */}
        <div className="text-center">

          <button
            onClick={() => setShowShare(true)}
            className="btn btn-brand btn-sm rounded-pill px-4 mb-3"
          >
            Share Links
          </button>

          <div className="small text-muted">
            End of records
          </div>

        </div>

      </div>

      {/* SHARE MODAL */}
      {showShare && (
        <ShareRecordsModal
          onClose={() => setShowShare(false)}
        />
      )}
    </>
  );
}
