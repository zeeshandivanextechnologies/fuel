import { Link } from 'react-router-dom'
import {
  LuShieldCheck,
  LuLock,
  LuFileText,
  LuDatabase,
  LuHeadphones,
  LuArrowLeft,
} from 'react-icons/lu'

function PrivacyPolicy() {
  const sections = [
    {
      title: '1. Information We Collect',
      desc: 'We collect enterprise onboarding details including registered company name, GSTIN, authorised signatory contact information, geofenced yard coordinates, and fuel procurement telemetry.',
    },
    {
      title: '2. How We Use Your Data',
      desc: 'Your data is used strictly to schedule automated bowser dispatches, generate GST-compliant e-invoices, calibrate electronic flow meters, and provide real-time GPS delivery tracking.',
    },
    {
      title: '3. Data Security & Encryption',
      desc: 'All enterprise sessions, payment tokens, and API integrations are protected with TLS 1.3 encryption, hardware-backed 2FA, and role-based access controls.',
    },
    {
      title: '4. Statutory & GST Compliance',
      desc: 'Transaction records, NABL calibration certificates, and IRN hashes are retained in accordance with Indian tax, PESO, and Legal Metrology regulations.',
    },
    {
      title: '5. Third-Party Telemetry & Payment Partners',
      desc: 'We share only necessary dispatch or payment verification data with RBI-licensed payment gateways, GSTN portals, and certified fleet telemetry providers.',
    },
    {
      title: '6. Cookies & Session Management',
      desc: 'Essential cookies and encrypted session tokens are used to maintain your authenticated terminal state and remember your preferred delivery yard.',
    },
    {
      title: '7. Geofencing & Location Telemetry',
      desc: 'Yard coordinates and bowser GPS feeds are processed solely for route optimization, arrival alerts, and proof-of-delivery verification.',
    },
    {
      title: '8. Data Retention Policy',
      desc: 'Enterprise order logs, calibration slips, and tax invoices are retained for a minimum of 8 years as mandated under Indian statutory and GST audit laws.',
    },
    {
      title: '9. Your Rights & Access Controls',
      desc: 'Authorised account directors may request data exports, yard access revocation, or profile updates directly from Account Settings or via our Ops Desk.',
    },
    {
      title: '10. Contact & Data Requests',
      desc: 'For data access, correction, or compliance inquiries, reach our Data Protection & Operations Desk at dispatch@torvix.in or +91 120 499 8200.',
    },
  ]

  return (
    <div className="dash-home-wrapper py-4 py-lg-5">
      <div className="container-fluid px-lg-5 px-3">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="mb-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
              <div>
                <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                  <span className="dash-dot-green"></span>
                  <span>LEGAL &amp; COMPLIANCE</span>
                </div>
                <h2 className="dash-section-title mb-1">Privacy Policy</h2>
                <p className="dash-section-sub mb-0">
                  Last updated: November 2026 · TORVIX Energy Dispatch Pvt. Ltd.
                </p>
              </div>
              <Link
                to="/"
                className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2 text-decoration-none align-self-start"
              >
                <LuArrowLeft size={15} />
                <span>Back to Home</span>
              </Link>
            </div>

            <div className="dash-card mb-4">
              <div className="d-flex flex-column gap-3">
                {sections.map((sec, idx) => (
                  <div key={idx} className="ro-dest-box p-3">
                    <h6 className="dash-card-heading mb-1">{sec.title}</h6>
                    <p className="dash-stat-sub mb-0">{sec.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="row">
              {[
                { icon: <LuShieldCheck size={18} />, title: 'ISO / Enterprise Security', desc: 'Encrypted telemetry & logs' },
                { icon: <LuLock size={18} />, title: '2FA Protected Access', desc: 'Role-based yard permissions' },
                { icon: <LuDatabase size={18} />, title: 'GSTN & PESO Compliant', desc: 'Statutory record retention' },
                { icon: <LuHeadphones size={18} />, title: '24/7 Compliance Desk', desc: '+91 120 499 8200' },
              ].map((item, idx) => (
                <div key={idx} className="col-lg-3 col-md-6 col-sm-12 mb-3">
                  <div className="fuel-quality-box">
                    <div className="fuel-quality-icon-box">
                      <span>{item.icon}</span>
                    </div>
                    <div className="fuel-quality-content">
                      <h5>{item.title}</h5>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
