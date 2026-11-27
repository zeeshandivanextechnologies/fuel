import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container-fluid px-lg-5 px-3">
        {/* Top Footer Section */}
        <div className="footer-top">
          <div className="row ">
            {/* Brand / About Column */}
            <div className="col-lg-4 pe-lg-5">
              <div className="footer-brand">
                <Link to="/" className="d-inline-flex align-items-center">
                  <img src="/logo.png" alt="TORVIX" className="footer-logo" />
                </Link>
              </div>
              <p className="footer-desc">
                Industrial-grade mobile fuel dispatch, micro-grid charging infrastructure, and algorithmic telemetry for high-tempo global fleets.
              </p>
              <div className="telemetry-badge d-inline-flex align-items-center">
                <span className="telemetry-dot"></span>
                <span className="telemetry-text">Live Operations Telemetry Active</span>
              </div>
            </div>

            {/* Solutions Column */}
            <div className="col-sm-6 col-md-4 col-lg-2 offset-lg-1 mb-lg-0 mb-3">
              <h6 className="footer-heading">SOLUTIONS</h6>
              <ul className="footer-links">
                <li><Link to="/solutions">Automated Fleet Dispatch</Link></li>
                <li><Link to="/solutions">High-Output Mobile EV Hubs</Link></li>
                <li><Link to="/solutions">Hydrogen Refueling Units</Link></li>
                <li><Link to="/solutions">Precision Metering APIs</Link></li>
              </ul>
            </div>

            {/* Compliance & Security Column */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-lg-0 mb-3">
              <h6 className="footer-heading">COMPLIANCE &amp; SECURITY</h6>
              <ul className="footer-links">
                <li><Link to="/compliance">ISO 9001:2015 Quality Mgmt</Link></li>
                <li><Link to="/compliance">ISO 14001:2015 Environmental</Link></li>
                <li><Link to="/compliance">ISO 27001 Cloud Infrastructure</Link></li>
                <li><Link to="/compliance">DOT &amp; ADR Hazardous Certified</Link></li>
              </ul>
            </div>

            {/* Corporate Column */}
            <div className="col-12 col-sm-6 col-md-4 col-lg-2 mb-lg-0 mb-3">
              <h6 className="footer-heading">CORPORATE</h6>
              <ul className="footer-links">
                <li><Link to="/corporate">Executive Governance</Link></li>
                <li><Link to="/corporate">ESG Audit Disclosures</Link></li>
                <li><Link to="/corporate">Operational Command Centers</Link></li>
                <li><Link to="/corporate">Press &amp; Media Kit</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar Section */}
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-5 text-center text-md-start">
              <p className="copyright-text mb-0">
                &copy; {currentYear} TORVIX Industrial Energy Mobility Systems Inc. All rights reserved.
              </p>
            </div>
            <div className="col-md-7 text-center text-md-end">
              <ul className="footer-legal-links mb-0 d-inline-flex flex-wrap justify-content-center justify-content-md-end gap-3 gap-lg-4">
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/terms-of-dispatch">Terms of Dispatch</Link></li>
                <li><Link to="/security-disclosures">Security Disclosures</Link></li>
                <li><span className="global-nodes">Global Nodes: Operational</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
