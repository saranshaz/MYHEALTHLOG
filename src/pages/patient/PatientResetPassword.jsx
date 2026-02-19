import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../components/NotificationSystem';

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
);

export default function PatientResetPassword() {
    const navigate = useNavigate();
    const { notify, confirm } = useNotification();

    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const toggleVisibility = (field) => {
        setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            notify.error("New passwords do not match!");
            return;
        }

        if (formData.newPassword.length < 8) {
            notify.warning("Password should be at least 8 characters long.");
            return;
        }

        const isConfirmed = await confirm("Are you sure you want to change your password?", "Confirm Password Change");

        if (isConfirmed) {
            setIsSubmitting(true);
            // Simulate API call
            setTimeout(() => {
                notify.success("Password changed successfully! 🔐");
                setIsSubmitting(false);
                navigate("/patient/profile");
            }, 1000);
        }
    };

    return (
        <div className="container py-5 animate-fade-in-up">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <button
                        onClick={() => navigate("/patient/profile")}
                        className="btn btn-link text-decoration-none text-muted mb-4 ps-0"
                    >
                        ← Back to Profile
                    </button>

                    <div className="glass-card p-5">
                        <div className="text-center mb-4">
                            <div className="bg-brand-subtle text-brand p-3 rounded-circle d-inline-block mb-3 fs-3">
                                🔒
                            </div>
                            <h3 className="fw-bold">Reset Password</h3>
                            <p className="text-muted small">Enter your current password and choose a new one.</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="form-label fw-semibold small">Current Password</label>
                                <div className="position-relative d-flex align-items-center">
                                    <input
                                        required
                                        type={showPasswords.current ? "text" : "password"}
                                        name="currentPassword"
                                        className="form-control"
                                        style={{ paddingRight: '45px' }}
                                        placeholder="••••••••"
                                        value={formData.currentPassword}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-link position-absolute end-0 text-muted border-0 h-100 d-flex align-items-center px-3 text-decoration-none shadow-none"
                                        onClick={() => toggleVisibility('current')}
                                    >
                                        {showPasswords.current ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>

                            <hr className="my-4 opacity-75" />

                            <div className="mb-3">
                                <label className="form-label fw-semibold small">New Password</label>
                                <div className="position-relative d-flex align-items-center">
                                    <input
                                        required
                                        type={showPasswords.new ? "text" : "password"}
                                        name="newPassword"
                                        className="form-control"
                                        style={{ paddingRight: '45px' }}
                                        placeholder="••••••••"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-link position-absolute end-0 text-muted border-0 h-100 d-flex align-items-center px-3 text-decoration-none shadow-none"
                                        onClick={() => toggleVisibility('new')}
                                    >
                                        {showPasswords.new ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                                <div className="form-text extra-small">
                                    Min. 8 characters with a mix of letters and numbers.
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold small">Confirm New Password</label>
                                <div className="position-relative d-flex align-items-center">
                                    <input
                                        required
                                        type={showPasswords.confirm ? "text" : "password"}
                                        name="confirmPassword"
                                        className="form-control"
                                        style={{ paddingRight: '45px' }}
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-link position-absolute end-0 text-muted border-0 h-100 d-flex align-items-center px-3 text-decoration-none shadow-none"
                                        onClick={() => toggleVisibility('confirm')}
                                    >
                                        {showPasswords.confirm ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-brand w-100 py-3 rounded-pill fw-bold shadow-sm mt-2"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Updating...' : 'Update Password'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
