import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import SuspendUserModal from "../../components/admin/SuspendUserModal";

export default function AdminUserView() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showSuspend, setShowSuspend] = useState(false);


  return (
    <div className="container-fluid py-4">

      {/* ===== USER HEADER ===== */}
      <div className="bg-white rounded-4 shadow-sm p-4 mb-4 d-flex justify-content-between align-items-center">

        <div className="d-flex align-items-center gap-4">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="profile"
            className="rounded-4"
            width="90"
          />

          <div>

            <h4 className="fw-bold mb-1">
              John Doe{" "}
              <span className="badge bg-success-subtle text-success ms-2">
                ACTIVE
              </span>
            </h4>

            <div className="text-muted small">
              ID: <span className="text-primary">#PAT-9082</span>
            </div>

            <div className="small text-muted mt-1">
              📍 New York, USA &nbsp; • &nbsp; Patient since 2023
            </div>

          </div>

        </div>

        {/* ACTIONS */}
        <div className="d-flex gap-2">

          
          

        <button
  onClick={() => setShowSuspend(true)}
  className="btn btn-outline-danger rounded-pill px-3"
>
  ⛔ Suspend Account
</button>


        </div>

      </div>

      {/* ===== GRID ===== */}
      <div className="row g-4">

        {/* LEFT */}
        <div className="col-lg-8">

          {/* ACCOUNT DETAILS */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <div className="d-flex justify-content-between mb-3">
              <h6 className="fw-bold">Account Details</h6>

              <button
                onClick={() => alert("Edit Info")}
                className="btn btn-sm btn-link text-primary"
              >
                Edit Info
              </button>
            </div>

            <div className="row gy-3">

              <div className="col-md-6">
                <small className="text-muted">EMAIL ADDRESS</small>
                <div className="fw-semibold">john.doe@email.com</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">PHONE NUMBER</small>
                <div className="fw-semibold">+1 (555) 012-3456</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">JOINED DATE</small>
                <div className="fw-semibold">January 12, 2023</div>
              </div>

              <div className="col-md-6">
                <small className="text-muted">LAST LOGIN IP</small>
                <div className="fw-semibold">192.168.1.1</div>
              </div>

            </div>

          </div>

          {/* ACTIVITY */}
          <div className="bg-white rounded-4 shadow-sm p-4">

            <h6 className="fw-bold mb-3">Activity Stats</h6>

            <div className="row g-3">

              {[
                ["Total Shares", 14],
                ["Total Documents", 32],
                ["Medical Events", 8],
              ].map(([label, val]) => (
                <div key={label} className="col-md-4">

                  <div className="border rounded-4 p-3 h-100">

                    <small className="text-muted">
                      {label}
                    </small>

                    <h4 className="fw-bold mt-1">
                      {val}
                    </h4>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="col-lg-4">

          {/* SECURITY */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4">

            <h6 className="fw-bold mb-3">
              Security
            </h6>

            <div className="alert alert-success py-2 small">
              ✅ 2FA Enabled – Authenticator App
            </div>

            <div className="small text-muted">
              Last password reset
            </div>

            <div className="fw-semibold mb-2">
              3 months ago
            </div>

            <button
              onClick={() => alert("Open login history")}
              className="btn btn-sm btn-link p-0"
            >
              View login history
            </button>

          </div>

          {/* LINKED */}
          <div className="bg-white rounded-4 shadow-sm p-4">

            <h6 className="fw-bold mb-3">
              Linked Profiles
            </h6>

            {[
              ["Mary Doe", "Parent"],
              ["Timmy Doe", "Child"],
            ].map(([name, rel]) => (
              <div
                key={name}
                className="d-flex justify-content-between align-items-center border rounded-3 p-2 mb-2"
              >

                <div>
                  <div className="fw-semibold">
                    {name}
                  </div>
                  <small className="text-muted">
                    Relationship: {rel}
                  </small>
                </div>

                <span>›</span>

              </div>
            ))}

            <button
              onClick={() => alert("Link profile")}
              className="btn btn-outline-primary w-100 rounded-3 mt-3"
            >
              + Link Profile
            </button>

          </div>

        </div>

      </div>
      <SuspendUserModal
  show={showSuspend}
  username="John Doe"
  onClose={() => setShowSuspend(false)}
  onConfirm={() => {
    alert("User suspended!");
    setShowSuspend(false);
  }}
/>


    </div>
  );
}
