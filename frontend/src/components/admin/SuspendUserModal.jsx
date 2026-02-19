export default function SuspendUserModal({
  show,
  onClose,
  onConfirm,
  username = "John Doe",
}) {
  if (!show) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{
        background: "rgba(0,0,0,0.4)",
        zIndex: 2000,
      }}
    >
      <div
        className="bg-white rounded-4 shadow-lg p-4 text-center"
        style={{ width: 420 }}
      >

        {/* ICON */}
        <div className="mb-3">
          <div
            className="bg-danger-subtle text-danger rounded-circle d-inline-flex align-items-center justify-content-center"
            style={{ width: 60, height: 60, fontSize: 28 }}
          >
            ⚠️
          </div>
        </div>

        {/* TITLE */}
        <h5 className="fw-bold">
          Suspend User?
        </h5>

        <p className="text-muted small mt-2">
          Are you sure you want to suspend{" "}
          <span className="fw-semibold">
            {username}
          </span>
          ? This user will no longer be able to log in to the
          MyHealthLog system.
        </p>

        {/* BUTTONS */}
        <div className="d-flex justify-content-center gap-3 mt-4">

          <button
            onClick={onClose}
            className="btn btn-outline-secondary rounded-pill px-4"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="btn btn-danger rounded-pill px-4"
          >
            Suspend User
          </button>

        </div>

      </div>
    </div>
  );
}
