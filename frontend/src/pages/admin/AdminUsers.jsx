import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminUsers() {
  const navigate = useNavigate();

  const allUsers = [
    {
      id: 1,
      initials: "SJ",
      name: "Dr. Sarah Jenkins",
      role: "Admin",
      email: "sarah.j@myhealthlog.com",
      status: "Active",
      created: "Oct 12, 2023",
    },
    {
      id: 2,
      initials: "JD",
      name: "John Doe",
      role: "Patient",
      email: "john.doe@email.com",
      status: "Active",
      created: "Nov 05, 2023",
    },
    {
      id: 3,
      initials: "ES",
      name: "Emily Stone",
      role: "Patient",
      email: "emily.s@provider.com",
      status: "Suspended",
      created: "Sep 20, 2023",
    },
    {
      id: 4,
      initials: "MK",
      name: "Michael Scott",
      role: "Doctor",
      email: "michael@clinic.com",
      status: "Active",
      created: "Oct 01, 2023",
    },
  ];

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const pageSize = 3;

  const filtered = allUsers.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toString().includes(search);

    const matchRole = role === "All" || u.role === role;
    const matchStatus = status === "All" || u.status === status;

    return matchSearch && matchRole && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);

  const visible = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const toggleSuspend = (id) => {
    alert(`Toggle suspend user id ${id}`);
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h5 className="fw-bold mb-1">User Management</h5>
          <small className="text-muted">
            Manage platform access and permissions for patients and staff.
          </small>
        </div>

        

      </div>

      {/* FILTER BAR */}
      <div className="bg-white rounded-4 shadow-sm p-3 mb-4">

        <div className="d-flex gap-3 align-items-center">

          <input
            placeholder="Search by name, email, or ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="form-control"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="form-select w-auto"
          >
            <option>All</option>
            <option>Admin</option>
            <option>Doctor</option>
            <option>Patient</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="form-select w-auto"
          >
            <option>All</option>
            <option>Active</option>
            <option>Suspended</option>
          </select>

        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-4 shadow-sm p-4">

        <table className="table align-middle">

          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Status</th>
              <th>Created Date</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>

          <tbody>

            {visible.map((u) => (
              <tr key={u.id}>

                <td>
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="bg-primary-subtle text-primary rounded-circle fw-semibold d-flex align-items-center justify-content-center"
                      style={{ width: 34, height: 34 }}
                    >
                      {u.initials}
                    </div>
                    {u.name}
                  </div>
                </td>

                <td>
                  <span className="badge bg-primary-subtle text-primary">
                    {u.role}
                  </span>
                </td>

                <td>{u.email}</td>

                <td>
                  <span
                    className={`badge ${
                      u.status === "Active"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    ● {u.status}
                  </span>
                </td>

                <td>{u.created}</td>

                <td className="text-end">

                  <button
                    onClick={() =>
                      navigate(`/admin/users/${u.id}`)
                    }
                    className="btn btn-sm btn-link text-primary"
                  >
                    View Profile
                  </button>

                  <button
                    onClick={() => toggleSuspend(u.id)}
                    className={`btn btn-sm btn-link ${
                      u.status === "Active"
                        ? "text-danger"
                        : "text-success"
                    }`}
                  >
                    {u.status === "Active"
                      ? "Suspend"
                      : "Activate"}
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {/* FOOTER */}
        <div className="d-flex justify-content-between align-items-center mt-3">

          <small className="text-muted">
            Showing {visible.length} of {filtered.length} results
          </small>

          <div className="d-flex gap-2">

            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="btn btn-light btn-sm"
            >
              Previous
            </button>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="btn btn-light btn-sm"
            >
              Next
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
