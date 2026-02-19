import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

export default function DoctorRecordOverlay() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Close on ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") navigate(-1);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate]);

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        background: "rgba(0,0,0,.4)",
        zIndex: 2000,
      }}
    >
      {/* SCROLLABLE CARD */}
      <div
        className="bg-white rounded-4 shadow-lg position-relative d-flex flex-column"
        style={{
          width: "920px",
          maxWidth: "96%",
          maxHeight: "90vh",
          overflow: "hidden",
        }}
      >
        {/* CLOSE */}
        <button
          className="btn-close position-absolute top-0 end-0 m-3 z-3"
          onClick={() => navigate(-1)}
        />

        {/* ======================
              SCROLL BODY
        ====================== */}
        <div
          className="p-4"
          style={{
            overflowY: "auto",
          }}
        >
          {/* HEADER */}
          <div className="mb-4">
            <div className="small text-muted">
              Medical Record / #{id}
            </div>

            <h5 className="fw-bold mb-1">
              COVID-19 Vaccination (Pfizer-BioNTech)
            </h5>

            <div className="text-muted small">
              Category: Vaccination
            </div>
          </div>

          {/* INFO GRID */}
          <div className="row g-3 mb-4">

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <div className="small text-muted">
                  Physician
                </div>
                <div className="fw-semibold">
                  Dr. Sarah Johnson
                </div>
                <div className="small text-muted">
                  Family Medicine
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <div className="small text-muted">
                  Facility
                </div>
                <div className="fw-semibold">
                  Central General Hospital
                </div>
                <div className="small text-muted">
                  Main Campus, Unit 4B
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="border rounded-3 p-3 h-100">
                <div className="small text-muted">
                  Visit Date
                </div>
                <div className="fw-semibold">
                  Oct 12, 2023
                </div>
                <div className="small text-muted">
                  09:30 AM EST
                </div>
              </div>
            </div>

          </div>

          {/* CLINICAL NOTES */}
          <div className="border rounded-4 p-4 mb-4 bg-light">

            <h6 className="fw-semibold mb-3">
              Clinical Notes
            </h6>

            <p className="small text-muted mb-2">
              The patient presented for a routine seasonal influenza and COVID-19
              booster vaccination. Patient denied any current symptoms of fever,
              respiratory illness, chest discomfort, dizziness, or allergic
              reactions to prior immunizations. Pre-vaccination screening was
              conducted, and no contraindications were identified.
            </p>

            <p className="small text-muted mb-2">
              Vaccine administered intramuscularly into the left deltoid using
              sterile technique. Lot number and manufacturer verified prior to
              administration. Patient was observed in the clinic for
              approximately 15 minutes post-injection and remained stable with
              no immediate adverse reactions noted.
            </p>

            <p className="small text-muted mb-2">
              Vital signs remained within normal limits throughout the
              observation period. Patient reported mild soreness at injection
              site prior to discharge but denied headache, nausea, dizziness, or
              shortness of breath.
            </p>

            <hr />

            <p className="small mb-1">
              <strong>Diagnosis:</strong> Encounter for immunization (Z23)
            </p>

            <p className="small mb-1">
              <strong>Treatment Administered:</strong> Pfizer-BioNTech COVID-19
              Booster Vaccine — 0.5 mL IM, left deltoid.
            </p>

            <p className="small mb-1">
              <strong>Symptoms / Observations:</strong> No immediate adverse
              effects observed. Mild localized tenderness at injection site.
            </p>

            <p className="small">
              <strong>Follow-up Instructions:</strong> Patient advised to monitor
              for fever, rash, swelling, or difficulty breathing and to seek
              urgent medical attention if symptoms occur. Over-the-counter
              analgesics may be taken for soreness if needed. No routine follow-up
              appointment required unless symptoms develop.
            </p>

          </div>

          {/* FILES */}
          <div className="mb-4">

            <h6 className="fw-semibold mb-3">
              Attached Documents
            </h6>

            <div className="d-flex gap-3 flex-wrap">

              <div className="border rounded-3 p-3 d-flex align-items-center gap-2">
                📄 Vaccination_Report.pdf
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => alert("Downloading…")}
                >
                  ⬇
                </button>
              </div>

              <div className="border rounded-3 p-3 d-flex align-items-center gap-2">
                🖼 Receipt.png
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => alert("Opening…")}
                >
                  👁
                </button>
              </div>

            </div>

          </div>

          {/* ACTION BAR */}
          <div className="bg-light rounded-4 p-3 d-flex justify-content-between align-items-center">

            <span className="small text-muted">
              Secure audit active — all access is logged and monitored
            </span>

            <div className="d-flex gap-2">

              <button
                onClick={() => window.print()}
                className="btn btn-outline-secondary btn-sm"
              >
                Print
              </button>

              <button
                onClick={() => alert("PDF generated")}
                className="btn btn-brand btn-sm"
              >
                Generate PDF
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
