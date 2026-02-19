import React from "react";

export default function PrivacyPolicy() {
    console.log("PrivacyPolicy rendered");
    return (
        <div className="container py-5">
            <div className="mx-auto" style={{ maxWidth: "900px" }}>

                <div className="text-center mb-5 animate-fade-in-up">
                    <h2 className="fw-bold text-brand display-5 mb-3">Privacy Policy</h2>
                    <p className="text-muted lead">
                        Your privacy is our top priority. Learn how we handle your health data.
                    </p>
                </div>

                <div className="bg-white rounded-4 shadow-sm p-5 animate-fade-in-up delay-1">

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">Introduction</h4>
                        <p className="text-muted">
                            MyHealthLog collects personal health information such as medical records, uploaded documents, and profile data to provide secure digital health management services. We are committed to protecting your personal information and your right to privacy.
                        </p>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">What Data We Collect</h4>
                        <ul className="text-muted">
                            <li className="mb-2">Personal identification information (Name, email address, phone number, etc.)</li>
                            <li className="mb-2">Health records, prescriptions, and lab reports uploaded by you.</li>
                            <li className="mb-2">Usage data and interaction logs within the platform.</li>
                        </ul>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">How We Use Data</h4>
                        <p className="text-muted">
                            We use your data to maintain and improve our services, including providing you with your health history, enabling doctor access sharing features, and ensuring the security of your account.
                        </p>
                    </section>

                    <section className="mb-5">
                        <h4 className="fw-bold text-dark mb-3">Data Sharing</h4>
                        <p className="text-muted">
                            We do not sell or share user data with third parties without your explicit consent. Data is only shared with healthcare providers when you specifically authorize access via our sharing features.
                        </p>
                    </section>

                    <section className="mb-0">
                        <h4 className="fw-bold text-dark mb-3">Contact Info</h4>
                        <p className="text-muted mb-0">
                            If you have any questions about this privacy policy, please contact us at <a href="mailto:privacy@myhealthlog.com" className="text-brand fw-semibold text-decoration-none">privacy@myhealthlog.com</a>.
                        </p>
                    </section>

                </div>

                <div className="d-flex justify-content-center mt-5 text-muted small">
                    &copy; {new Date().getFullYear()} MyHealthLog. All rights reserved.
                </div>

            </div>
        </div>
    );
}
