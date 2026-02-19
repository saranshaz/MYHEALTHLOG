import React from "react";

export default function HIPAA() {
    return (
        <div className="container py-5">
            <div className="mx-auto" style={{ maxWidth: "900px" }}>

                <div className="text-center mb-5 animate-fade-in-up">
                    <h2 className="fw-bold text-brand display-5 mb-3">HIPAA Compliance</h2>
                    <p className="text-muted lead">
                        Our commitment to healthcare data standards and privacy.
                    </p>
                </div>

                <div className="bg-white rounded-4 shadow-sm p-5 animate-fade-in-up delay-1">

                    <div className="d-flex align-items-start gap-4 mb-5">
                        <div className="bg-brand-subtle p-3 rounded-circle text-brand">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM5 8h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="fw-bold text-dark mb-2">Privacy-First Architecture</h4>
                            <p className="text-muted mb-0">
                                MyHealthLog is designed with privacy-first architecture inspired by HIPAA security standards. While this platform serves as an academic project demonstration, we have implemented core principles of health data security including encrypted storage, secure access control, and audit trails.
                            </p>
                        </div>
                    </div>

                    <div className="alert alert-info border-0 bg-info-subtle text-info-emphasis rounded-3 p-4">
                        <h6 className="fw-bold mb-2">🎓 Academic Project Disclaimer</h6>
                        <p className="mb-0 small opacity-75">
                            This application is developed for educational purposes. Access controls and data handling are built to simulate real-world compliance requirements, but this system has not undergone official HIPAA certification audits.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}
