import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuHeadphones,
  LuMail,
  LuMapPin,
  LuClock,
  LuSend,
  LuCircleCheck,
  LuShieldCheck,
  LuFlaskConical,
  LuGauge,
  LuTruck,
} from 'react-icons/lu'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Header */}
        <div className="mb-4">
          <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
            <span className="dash-dot-green"></span>
            <span>24/7 ENTERPRISE DISPATCH SUPPORT</span>
          </div>
          <h2 className="dash-section-title mb-1">Contact TORVIX Operations</h2>
          <p className="dash-section-sub mb-0">
            Reach our fleet logistics engineers, bulk procurement desk, or emergency terminal support team.
          </p>
        </div>

        <div className="row align-items-start">
          <div className="col-lg-7">
            <div className="dash-card">
              <div className="d-flex align-items-start gap-2 mb-3 ">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuSend size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Send a Dispatch Inquiry</h5>
                  <p className="dash-stat-sub mb-0">
                    Average enterprise response time: under 15 minutes.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="ro-dest-box p-4 text-center">
                  <div className="dash-stat-icon mx-auto mb-3 mo-empty-icon">
                    <LuCircleCheck size={24} />
                  </div>
                  <h5 className="dash-card-heading mb-2">Inquiry Logged Successfully</h5>
                  <p className="dash-stat-sub mx-auto mb-3 mo-empty-sub">
                    Our operations desk has received your request and will contact you shortly.
                  </p>
                  <button
                    type="button"
                    className="dash-add-btn px-4 py-2 border-0"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row  mb-3">
                    <div className=" col-md-6">
                      <label className="form-label dash-stat-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="Vikram Malhotra"
                        required
                      />
                    </div>
                    <div className=" col-md-6">
                      <label className="form-label dash-stat-label">Enterprise Email</label>
                      <input
                        type="email"
                        className="form-control dash-select"
                        placeholder="name@company.com"
                        required
                      />
                    </div>
                    <div className=" col-md-6">
                      <label className="form-label dash-stat-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control dash-select"
                        placeholder="+91 98102 34567"
                        required
                      />
                    </div>
                    <div className=" col-md-6">
                      <label className="form-label dash-stat-label">Inquiry Type</label>
                      <select className="form-select dash-select" defaultValue="Bulk Fuel Procurement">
                        <option>Bulk Fuel Procurement</option>
                        <option>Live Bowser Tracking Support</option>
                        <option>GST E-Invoicing &amp; Billing</option>
                        <option>New Geofenced Yard Onboarding</option>
                      </select>
                    </div>
                    <div className="col-lg-12">
                      <label className="form-label dash-stat-label">Message / Yard Details</label>
                      <textarea
                        rows="4"
                        className="form-control dash-select"
                        placeholder="Share your fuel grade requirement, delivery yard location, or order ID..."
                        required
                      ></textarea>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <Link to="/" className="fp-view-btn fz-14">
                      Back to Home
                    </Link>
                    <button
                      type="submit"
                      className="dash-add-btn fz-14 d-inline-flex align-items-center gap-2 "
                    >
                      <LuSend size={15} />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="col-lg-5 ">
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Direct Operations Channels</h5>
              <div className="d-flex flex-column gap-3">
                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuHeadphones size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">24/7 OPS COMMAND</div>
                    <div className="fw-semibold text-dark fz-14">+91 120 499 8200</div>
                    <div className="dash-stat-sub fz-12">Emergency &amp; terminal dispatch hotline</div>
                  </div>
                </div>

                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuMail size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">ENTERPRISE DESK</div>
                    <div className="fw-semibold text-dark fz-14">dispatch@torvix.in</div>
                    <div className="dash-stat-sub fz-12">Bulk contracts &amp; GST reconciliation</div>
                  </div>
                </div>

                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuMapPin size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">CORPORATE HEADQUARTERS</div>
                    <div className="fw-semibold text-dark fz-13-5">
                      Plot 42, Sector 18, Cyber City Phase 2, Gurugram, Haryana — 122002
                    </div>
                  </div>
                </div>

                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuClock size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">TERMINAL OPERATING HOURS</div>
                    <div className="fw-semibold text-dark fz-13-5">Mon – Sun · 24 Hours Automated</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dash-card">
              <h6 className="dash-card-heading mb-2">NCR Dispatch Hub Location</h6>
              <div className="ot-map-box">
                <iframe
                  title="TORVIX NCR Hub"
                  src="https://www.google.com/maps?q=Cyber+City,+Gurugram,+Haryana&output=embed"
                  className="w-100 h-100 border-0 rounded-3"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-3">
          {[
            { icon: <LuFlaskConical size={18} />, title: 'BS-VI Lab Certified', desc: 'Direct refinery batch testing' },
            { icon: <LuGauge size={18} />, title: 'Legal Metrology Flow Meters', desc: 'Tamper-proof digital encoders' },
            { icon: <LuShieldCheck size={18} />, title: 'PESO Certified Fleet', desc: 'Industrial safety compliance' },
            { icon: <LuTruck size={18} />, title: 'Priority Bowser Dispatch', desc: 'Live GPS telemetry tracking' },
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
  )
}

export default Contact
