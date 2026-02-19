export default function DashboardFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="dashboard-footer py-3 mt-auto">
            <div className="container">
                <div className="row align-items-center">

                    {/* Left Section: Brand */}
                    <div className="col-md-4 text-center text-md-start mb-2 mb-md-0">
                        <h5 className="fw-bold text-white mb-0" style={{ letterSpacing: '0.5px' }}>MyHealthLog</h5>
                        <p className="small text-white-50 mb-0" style={{ fontSize: '0.75rem' }}>Your secure digital health companion</p>
                    </div>

                    {/* Center Section: Copyright */}
                    <div className="col-md-4 text-center mb-2 mb-md-0">
                        <p className="small text-white-50 mb-0">
                            &copy; {currentYear} MyHealthLog. All rights reserved.
                        </p>
                    </div>

                    {/* Right Section: Contact & Version */}
                    <div className="col-md-4 text-center text-md-end">
                        <a href="mailto:support@myhealthlog.com" className="footer-link-dash small d-block d-md-inline-block me-md-3 text-white">
                            support@myhealthlog.com
                        </a>
                        <span className="small text-white-50">v1.0.0</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
