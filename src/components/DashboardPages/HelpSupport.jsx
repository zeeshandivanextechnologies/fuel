import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuHeadphones,
  LuMail,
  LuPhone,
  LuCircleCheck,
  LuSend,
  LuShieldCheck,
  LuFlaskConical,
  LuGauge,
  LuTruck,
  LuChevronDown,
} from 'react-icons/lu'

function HelpSupport() {
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    {
      q: 'How do I track my active bowser delivery?',
      a: 'Go to My Orders or Order Tracking (/dispatch/order-tracking) to view live GPS coordinates, bowser unit number, and driver contact details.',
    },
    {
      q: 'Where can I download GST e-invoices & calibration certificates?',
      a: 'Open Order History (/dispatch/order-history) and click View or PDF on any completed dispatch to download your GST Rule 46 tax invoice.',
    },
    {
      q: 'How do I add or update a geofenced delivery yard?',
      a: 'Navigate to Account Settings (/dispatch/account-settings) under Saved Addresses to manage tanks, yard officers, and geofence coordinates.',
    },
    {
      q: 'Can I modify or cancel an order after scheduling?',
      a: 'Orders can be modified or cancelled free of charge before terminal loading begins. Contact our 24/7 Ops Desk for urgent slot changes.',
    },
  ]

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
            <span>24/7 ENTERPRISE HELP &amp; SUPPORT</span>
          </div>
          <h2 className="dash-section-title mb-1">Help &amp; Support Center</h2>
          <p className="dash-section-sub mb-0">
            Get instant assistance with active dispatches, GST e-invoicing, or yard onboarding.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="row g-4 align-items-start">
          {/* Left: Support Ticket Form */}
          <div className="col-12 col-lg-7">
            <div className="dash-card">
              <div className="d-flex align-items-start gap-2 pb-3 mb-3 border-bottom-light">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuSend size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Raise a Support Ticket</h5>
                  <p className="dash-stat-sub mb-0">
                    Priority enterprise SLA: response within 15 minutes.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="ro-dest-box p-4 text-center">
                  <div className="dash-stat-icon mx-auto mb-3 mo-empty-icon">
                    <LuCircleCheck size={24} />
                  </div>
                  <h5 className="dash-card-heading mb-2">Support Ticket Created</h5>
                  <p className="dash-stat-sub mx-auto mb-3 mo-empty-sub">
                    Ticket #TOR-SUP-4821 has been assigned to our Noida &amp; NCR dispatch desk.
                  </p>
                  <button
                    type="button"
                    className="dash-add-btn px-4 py-2 border-0"
                    onClick={() => setSubmitted(false)}
                  >
                    Raise Another Ticket
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">Order ID (Optional)</label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="#ORD-TORVIX-2024-1025"
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">Issue Category</label>
                      <select className="form-select dash-select" defaultValue="Active Delivery & ETA">
                        <option>Active Delivery &amp; ETA</option>
                        <option>GST E-Invoice &amp; Billing</option>
                        <option>Yard Geofence &amp; Tank Setup</option>
                        <option>Fuel Quality &amp; Calibration</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label dash-stat-label">Describe Your Issue</label>
                      <textarea
                        rows="4"
                        className="form-control dash-select"
                        placeholder="Share details about your dispatch, yard gate pass, or invoice..."
                        required
                      ></textarea>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <Link to="/dispatch" className="fp-view-btn px-3 py-2 text-decoration-none">
                      Back to Dashboard
                    </Link>
                    <button
                      type="submit"
                      className="dash-add-btn d-inline-flex align-items-center gap-2 px-4 py-2 border-0"
                    >
                      <LuSend size={15} />
                      <span>Submit Ticket</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Direct Channels & FAQs */}
          <div className="col-12 col-lg-5 d-flex flex-column gap-4">
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Direct Support Channels</h5>
              <div className="d-flex flex-column gap-3">
                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuPhone size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">24/7 OPS COMMAND HOTLINE</div>
                    <div className="fw-semibold text-dark fz-14">+91 120 499 8200</div>
                    <div className="dash-stat-sub fz-12">Immediate bowser &amp; gate pass support</div>
                  </div>
                </div>
                <div className="ro-dest-box p-3 d-flex align-items-start gap-3">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                    <LuMail size={17} />
                  </div>
                  <div>
                    <div className="dash-stat-label">ENTERPRISE SUPPORT EMAIL</div>
                    <div className="fw-semibold text-dark fz-14">dispatch@torvix.in</div>
                    <div className="dash-stat-sub fz-12">Billing, GST ITC &amp; account queries</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Frequently Asked Questions</h5>
              <div className="d-flex flex-column gap-2">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="ro-dest-box p-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      className="btn btn-link p-0 w-100 d-flex align-items-center justify-content-between text-start text-decoration-none text-dark fw-semibold fz-13"
                    >
                      <span>{faq.q}</span>
                      <LuChevronDown size={15} className="flex-shrink-0 ms-2" />
                    </button>
                    {openFaq === idx && (
                      <p className="dash-stat-sub mt-2 mb-0 fz-12">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Features Strip */}
        <div className="row mt-4">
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

export default HelpSupport
