import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-soft px-3">
      <div
        className="bg-white shadow-lg rounded-4 overflow-hidden w-100"
        style={{ maxWidth: "900px" }}
      >
        <Outlet />
      </div>
    </div>
  );
}
