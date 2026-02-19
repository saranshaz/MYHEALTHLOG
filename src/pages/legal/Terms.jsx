import React from "react";

export default function Terms() {
    return (
        <div className="container py-5">
            <div className="mx-auto" style={{ maxWidth: "900px" }}>

                <div className="text-center mb-5 animate-fade-in-up">
                    <h2 className="fw-bold text-brand display-5 mb-3">Terms of Service</h2>
                    <p className="text-muted lead">
                        Please read these terms carefully before using MyHealthLog.
                    </p>
                </div>

                <div className="bg-white rounded-4 shadow-sm p-5 animate-fade-in-up delay-1">

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">Acceptance of Terms</h4>
                        <p className="text-muted">
                            By accessing or using MyHealthLog, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.
                        </p>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">User Responsibilities</h4>
                        <p className="text-muted">
                            By using MyHealthLog, you agree to use the platform responsibly. You verify that any medical information uploaded is accurate to the best of your knowledge and that you have the right to upload such information. You agree not to upload fraudulent, illegal, or harmful content.
                        </p>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">Account Security</h4>
                        <p className="text-muted">
                            You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password. MyHealthLog cannot and will not be liable for any loss or damage arising from your failure to comply with this security obligation.
                        </p>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">Limitation of Liability</h4>
                        <p className="text-muted">
                            In no event shall MyHealthLog, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                        </p>
                    </section>

                    <section className="mb-0">
                        <h4 className="fw-bold text-dark mb-3">Termination</h4>
                        <p className="text-muted mb-0">
                            We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                        </p>
                    </section>

                </div>

            </div>
        </div>
    );
}
