import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../../components/NotificationSystem";

export default function PatientProfile() {
  const navigate = useNavigate();
  const { confirm } = useNotification();
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  const [form, setForm] = useState({
    firstName: "Joseph",
    lastName: "Vijay",
    dob: "2003-06-20",
    gender: "Male",
    email: "joseph@example.com",
    phone: "+91 9876543210",
    emergency: "Mary Joseph",
    bloodGroup: "O+",
    allergies: "Peanuts",
    conditions: "Asthma",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setEditing(false);
    alert("Profile updated successfully ✅");
  };

  const handleCancel = () => {
    setEditing(false);
  };

  const handleLogout = async () => {
    const isConfirmed = await confirm("Are you sure you want to log out? Any unsaved changes will be lost.", "Logout Confirmation");
    if (isConfirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      navigate("/login");
    }
  };

  const handleEdit = () => {
    setActiveTab("personal");
    setEditing(true);
  };

  return (
    <div className="row g-4">

      {/* LEFT SIDEBAR */}
      <div className="col-md-3">

        {/* PROFILE CARD */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-3 text-center">

          <img
            src="https://i.pravatar.cc/150"
            alt="avatar"
            className="rounded-circle mb-3"
            width={90}
            height={90}
          />

          <h6 className="fw-semibold mb-0">
            Joseph Vijay
          </h6>

          <p className="small text-muted">
            Primary Profile
          </p>

        </div>

        {/* SIDE MENU */}
        <div className="bg-white rounded-4 shadow-sm p-3">

          {[
            { id: "personal", label: "Personal Information" },
            { id: "security", label: "Login & Security" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-100 text-start btn mb-2 ${activeTab === item.id
                ? "btn-primary"
                : "btn-outline-secondary"
                }`}
            >
              {item.label}
            </button>
          ))}

        </div>

      </div>

      {/* RIGHT CONTENT */}
      <div className="col-md-9">

        <div className="bg-white rounded-4 shadow-sm p-5">

          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <h5 className="fw-bold mb-0">
                Personal Information
              </h5>
              <p className="small text-muted">
                Manage your details and preferences
              </p>
            </div>

            {!editing ? (
              <button
                className="btn btn-brand"
                onClick={handleEdit}
              >
                Edit
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-brand"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
            )}

          </div>

          {/* BASIC DETAILS */}
          {activeTab === "personal" && (
            <>

              <h6 className="fw-semibold mb-3">
                Basic Details
              </h6>

              <div className="row g-3 mb-4">

                <div className="col-md-6">
                  <label className="form-label small">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-select"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

              </div>

              {/* CONTACT */}
              <h6 className="fw-semibold mb-3">
                Contact Information
              </h6>

              <div className="row g-3 mb-4">

                <div className="col-md-6">
                  <label className="form-label small">
                    Email
                  </label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Phone
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Emergency Contact
                  </label>
                  <input
                    name="emergency"
                    value={form.emergency}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

              </div>

              {/* MEDICAL */}
              <h6 className="fw-semibold mb-3">
                Medical Profile
              </h6>

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label small">
                    Blood Group
                  </label>
                  <input
                    name="bloodGroup"
                    value={form.bloodGroup}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label small">
                    Allergies
                  </label>
                  <input
                    name="allergies"
                    value={form.allergies}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label small">
                    Conditions
                  </label>
                  <input
                    name="conditions"
                    value={form.conditions}
                    onChange={handleChange}
                    disabled={!editing}
                    className="form-control"
                  />
                </div>

              </div>

            </>
          )}

          {/* SECURITY TAB */}
          {activeTab === "security" && (
            <div>

              <h6 className="fw-semibold mb-3">
                Login & Security
              </h6>

              <button
                className="btn btn-outline-danger"
                onClick={() => navigate("/patient/reset-password")}
              >
                Reset Password
              </button>

              <hr />

              <button
                className="btn btn-danger rounded-pill px-4"
                onClick={handleLogout}
              >
                Log out
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
