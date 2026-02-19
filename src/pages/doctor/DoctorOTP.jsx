import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export default function DoctorOTP() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  // expiry timer (seconds)
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes

  /* =====================
     AUTO EXPIRE TIMER
  ====================== */
  useEffect(() => {
    if (timeLeft <= 0) {
      navigate("/doctor/expired");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, navigate]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, "0");

  /* =====================
        OTP HANDLING
  ====================== */

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    // move next
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputsRef.current[index - 1].focus();
      }

      const updated = [...otp];
      updated[index] = "";
      setOtp(updated);
    }
  };

  const handleVerify = () => {
    const code = otp.join("");

    if (code.length !== 6) {
      alert("Enter full OTP da 😅");
      return;
    }

    navigate("/doctor/patient-view");
  };

  const resendOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimeLeft(120);

    inputsRef.current[0]?.focus();
  };

  return (
    <div className="min-vh-100 bg-lavender d-flex justify-content-center align-items-center">

      <div
        className="bg-white shadow rounded-4 px-4 py-5 text-center"
        style={{ width: 420 }}
      >
        {/* LOGO */}
        <div className="mb-3 fw-bold text-brand fs-5">
          MyHealthLog
        </div>

        {/* TITLE */}
        <h5 className="fw-bold mb-1">
          Verify Access
        </h5>

        <p className="text-muted small mb-4">
          Enter the 6-digit code sent to your email
        </p>

        {/* DETAILS CARD */}
        <div className="border rounded-3 px-3 py-2 mb-4 text-start bg-light-subtle">

          <div className="fw-semibold small">
            👤 John Doe
          </div>

          <div className="small text-muted">
            john@gmail.com
          </div>

          <div className="small text-muted">
            Central General Hospital
          </div>

        </div>

        {/* OTP INPUTS */}
        <div className="d-flex justify-content-center gap-3 mb-3">

          {otp.map((digit, index) => (

            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              value={digit}
              maxLength="1"
              onChange={(e) =>
                handleChange(e.target.value, index)
              }
              onKeyDown={(e) =>
                handleKeyDown(e, index)
              }
              className="form-control text-center fs-5 fw-bold rounded-3"
              style={{
                width: 48,
                height: 56,
              }}
            />

          ))}

        </div>

        {/* TIMER */}
        <div className="small text-muted mb-3">
          Code expires in{" "}
          <span className="fw-semibold text-danger">
            {minutes}:{seconds}
          </span>
        </div>

        {/* RESEND */}
        <div
          className="small text-brand fw-semibold mb-4"
          style={{ cursor: "pointer" }}
          onClick={resendOtp}
        >
          Resend OTP
        </div>

        {/* VERIFY */}
        <button
          onClick={handleVerify}
          className="btn btn-brand w-100 py-2 rounded-3"
        >
          Verify & Continue
        </button>

        {/* FOOTER */}
        <p className="small text-muted mt-4 mb-0">
          Having trouble?{" "}
          <span
            onClick={() => navigate("/doctor/access")}
            className="text-brand fw-semibold"
            style={{ cursor: "pointer" }}
          >
            Go back
          </span>
        </p>

      </div>
    </div>
  );
}
