export default function DoctorExpired() {
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">

      <div className="bg-white shadow rounded-4 p-4 text-center" style={{ width: 380 }}>

        <h5 className="fw-bold text-danger">Access Expired</h5>

        <p className="text-muted small">
          This invite link is no longer valid.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="btn btn-outline-secondary w-100"
        >
          Close
        </button>

      </div>

    </div>
  );
}
