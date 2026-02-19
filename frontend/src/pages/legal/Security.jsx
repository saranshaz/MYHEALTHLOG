import React from "react";

export default function Security() {
    return (
        <div className="container py-5">
            <div className="mx-auto" style={{ maxWidth: "900px" }}>

                <div className="text-center mb-5 animate-fade-in-up">
                    <h2 className="fw-bold text-brand display-5 mb-3">Security</h2>
                    <p className="text-muted lead">
                        How we protect your sensitive medical information.
                    </p>
                </div>

                <div className="bg-white rounded-4 shadow-sm p-5 animate-fade-in-up delay-1">

                    <div className="row g-5">

                        <div className="col-md-6">
                            <div className="mb-4">
                                <div className="bg-light d-inline-block p-3 rounded-circle mb-3 text-brand">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                                    </svg>
                                </div>
                                <h5 className="fw-bold text-dark">Encryption</h5>
                                <p className="text-muted small">
                                    All user data is encrypted in transit using TLS/SSL (HTTPS) ensuring that your connection to MyHealthLog is secure. Sensitive data at rest is stored in protected cloud infrastructure.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mb-4">
                                <div className="bg-light d-inline-block p-3 rounded-circle mb-3 text-brand">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                                        <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z" />
                                    </svg>
                                </div>
                                <h5 className="fw-bold text-dark">Authentication</h5>
                                <p className="text-muted small">
                                    We verify ownership of every account using secure email-based authentication. Sessions are time-limited and require re-authentication for sensitive actions.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mb-4">
                                <div className="bg-light d-inline-block p-3 rounded-circle mb-3 text-brand">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1H2.5zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zm3.5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0z" />
                                    </svg>
                                </div>
                                <h5 className="fw-bold text-dark">Secure Cloud Storage</h5>
                                <p className="text-muted small">
                                    Documents are stored in enterprise-grade storage buckets with strict access policies. Only authenticated users can access their own files.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="mb-4">
                                <div className="bg-light d-inline-block p-3 rounded-circle mb-3 text-brand">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
                                    </svg>
                                </div>
                                <h5 className="fw-bold text-dark">Role-Based Access</h5>
                                <p className="text-muted small">
                                    Doctors can only view patient records when explicitly granted permission. Admin access is restricted to system maintenance functions only.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}
