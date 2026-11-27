import { Link } from 'react-router-dom'
import {
  LuShieldCheck,
  LuFileText,
  LuGauge,
  LuHeadphones,
  LuArrowLeft,
} from 'react-icons/lu'

function TermsConditions() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      desc: 'By accessing the TORVIX Energy Dispatch platform or scheduling bulk fuel deliveries, your enterprise agrees to be bound by these Terms & Conditions.',
    },
    {
      title: '2. Enterprise Onboarding & KYC',
      desc: 'All commercial buyers must provide valid GSTIN, MCA corporate registration, and PESO-compliant yard details prior to dispatch activation.',
    },
    {
      title: '3. Fuel Quality & Calibration',
      desc: 'All High-Speed Diesel (HSD) dispatches conform to BS-VI specifications and are metered through Legal Metrology approved electronic flow meters.',
    },
    {
      title: '4. Order Scheduling & Delivery Windows',
      desc: 'Confirmed delivery slots are subject to terminal dispatch availability, traffic corridors, and safe yard access for bowser maneuvering.',
    },
    {
      title: '5. Pricing, GST & Invoicing',
      desc: 'Fuel rates are linked to real-time terminal benchmarks. Automated GST e-invoices with IRN hashes are issued upon metered delivery completion.',
    },
    {
      title: '6. Payment Terms & Credit Lines',
      desc: 'Orders may be settled via UPI, NEFT/RTGS, or approved Enterprise Credit Lines (Net-15 / Net-30). Overdue balances may pause dispatch privileges.',
    },
    {
      title: '7. Cancellation & Modification Policy',
      desc: 'Orders may be modified or cancelled free of charge before terminal loading. Post-loading cancellations may incur bowser mobilization charges.',
    },
    {
      title: '8. Site Safety & Manifold Compliance',
      desc: 'Buyers must ensure safe ground clearance, earthing, fire safety gear, and compatible 2-inch camlock couplings at the designated drop yard.',
    },
    {
      title: '9. Limitation of Liability',
      desc: 'TORVIX liability is limited to the invoiced value of the specific fuel batch in question and excludes indirect or consequential operational delays.',
    },
    {
      title: '10. Governing Law & Dispute Resolution',
      desc: 'These terms are governed by the laws of India, with exclusive jurisdiction vested in the courts of Gurugram, Haryana.',
    },
  ]

  return (
    <div className="dash-home-wrapper py-4 py-lg-5">
      <div className="container-fluid px-lg-5 px-3">
        <div className="row justify-content-center">
          <div className=" col-lg-10">
            <div className="mb-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
              <div>
                <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                  <span className="dash-dot-green"></span>
                  <span>LEGAL &amp; PROCUREMENT</span>
                </div>
                <h2 className="dash-section-title mb-1">Terms &amp; Conditions</h2>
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
                { icon: <LuShieldCheck size={18} />, title: 'PESO & BS-VI Compliant', desc: 'Certified fleet & fuel' },
                { icon: <LuGauge size={18} />, title: 'Zero-Tamper Metering', desc: 'Legal metrology sealed' },
                { icon: <LuFileText size={18} />, title: 'Automated GST E-Invoice', desc: 'Instant ITC reconciliation' },
                { icon: <LuHeadphones size={18} />, title: '24/7 Operations Desk', desc: '+91 120 499 8200' },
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

export default TermsConditions
