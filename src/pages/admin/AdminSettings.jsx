import { useState } from "react";

export default function AdminSettings() {

  const [form, setForm] = useState({
    expiry: 7,
    maxLinks: 25,
    otpValidity: 5,
    maxRetry: 3,
    senderEmail: "noreply@myhealthlog.com",
    retention: "1 Year",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  const handleDiscard = () => {
    window.location.reload();
  };

  return (
    <div className="container-fluid py-4">

      {/* HEADER */}
      <div className="mb-4">
        <h4 className="fw-bold">System Settings</h4>
        <p className="text-muted">
          Configure global platform security, sharing rules, and system behavior.
        </p>
      </div>

      {/* GRID */}
      <div className="row g-4">

        {/* SHARING */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">

            <h6 className="fw-semibold mb-3">
              Sharing Rules
            </h6>

            <div className="mb-3">
              <label className="form-label small">
                Default Expiry (days)
              </label>
              <input
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                className="form-control"
              />
              <small className="text-muted">
                Time before shared record links automatically expire.
              </small>
            </div>

            <div>
              <label className="form-label small">
                Max Share Links per User
              </label>
              <input
                name="maxLinks"
                value={form.maxLinks}
                onChange={handleChange}
                className="form-control"
              />
            </div>

          </div>
        </div>

        {/* OTP */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">

            <h6 className="fw-semibold mb-3">
              OTP Rules
            </h6>

            <div className="mb-3">
              <label className="form-label small">
                OTP Validity (minutes)
              </label>
              <input
                name="otpValidity"
                value={form.otpValidity}
                onChange={handleChange}
                className="form-control"
              />
              <small className="text-muted">
                Duration the One-Time Password remains active.
              </small>
            </div>

            <div>
              <label className="form-label small">
                Max Retry Attempts
              </label>
              <input
                name="maxRetry"
                value={form.maxRetry}
                onChange={handleChange}
                className="form-control"
              />
            </div>

          </div>
        </div>

        {/* NOTIFICATION */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">

            <h6 className="fw-semibold mb-3">
              Notification Config
            </h6>

            <label className="form-label small">
              System Sender Email
            </label>
            <input
              name="senderEmail"
              value={form.senderEmail}
              onChange={handleChange}
              className="form-control"
            />

            <small className="text-muted">
              Email address used for automated system alerts.
            </small>

          </div>
        </div>

        {/* RETENTION */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">

            <h6 className="fw-semibold mb-3">
              Audit Log Retention
            </h6>

            <label className="form-label small">
              Data Retention Period
            </label>

            <select
              name="retention"
              value={form.retention}
              onChange={handleChange}
              className="form-select"
            >
              <option>6 Months</option>
              <option>1 Year</option>
              <option>2 Years</option>
              <option>5 Years</option>
            </select>

            <small className="text-muted">
              Logs older than this period will be archived/purged.
            </small>

          </div>
        </div>

      </div>

      {/* SUCCESS */}
      {saved && (
        <div className="position-fixed bottom-0 start-50 translate-middle-x mb-5">

          <div className="bg-white shadow-sm px-4 py-2 rounded-pill d-flex align-items-center gap-2">

            <span className="text-success">✔</span>
            <span className="fw-semibold small">
              Settings updated successfully
            </span>

          </div>

        </div>
      )}

      {/* FOOTER BAR */}
      <div className="border-top mt-5 pt-4 d-flex justify-content-between align-items-center">

        <small className="text-muted">
          All changes are logged in the Audit Trail
        </small>

        <div className="d-flex gap-3">

          <button
            className="btn btn-light"
            onClick={handleDiscard}
          >
            Discard
          </button>

          <button
            className="btn btn-primary px-4"
            onClick={handleSave}
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}
