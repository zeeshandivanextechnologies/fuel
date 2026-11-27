import { Link } from 'react-router-dom'
import {
  LuCircleCheck,
  LuMapPin,
  LuClock,
  LuTruck,
  LuDownload,
  LuArrowRight,
  LuHeadphones,
  LuFlaskConical,
  LuGauge,
  LuShieldCheck,
  LuFileText,
} from 'react-icons/lu'

function OrderConfirmed() {
  const nextSteps = [
    { step: '01', title: 'Payment Verified', sub: 'Prepaid via HDFC Corporate Banking (#HDFC-882190)', done: true },
    { step: '02', title: 'Terminal Loading & Sealing', sub: 'Mathura Dispatch Terminal · Batch #TOR-BS6-DEL-8921', done: false },
    { step: '03', title: 'Bowser Dispatched', sub: 'Live GPS telemetry link sent via SMS & WhatsApp', done: false },
    { step: '04', title: 'Metered Delivery & E-Invoice', sub: 'Zero-tamper flow meter ticket & GST IRN sync', done: false },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Success Hero Card */}
        <div className="dash-card mo-active-card p-4 p-md-5 text-center mb-4">
          <div className="dash-stat-icon err-icon-wrap mx-auto mb-3">
            <LuCircleCheck size={30} />
          </div>
          <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
            <span className="dash-dot-green"></span>
            <span>ORDER CONFIRMED · DISPATCH SCHEDULED</span>
          </div>
          <h2 className="dash-section-title mb-2">Thank You! Your Fuel Order is Confirmed</h2>
          <p className="dash-section-sub mx-auto mb-3 mo-empty-sub">
            Order <strong className="text-dark">#ORD-TORVIX-2024-1025</strong> has been locked with Mathura Dispatch Terminal. Automated telemetry alerts have been enabled.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link
              to="/dispatch/order-tracking"
              className="dash-add-btn d-inline-flex align-items-center gap-2 px-4 py-2 text-decoration-none"
            >
              <span>Track Live GPS</span>
              <LuArrowRight size={15} />
            </Link>
            <Link
              to="/dispatch/order-history"
              className="fp-view-btn d-inline-flex align-items-center gap-2 px-4 py-2 text-decoration-none"
            >
              <LuDownload size={15} />
              <span>View Tax Invoice</span>
            </Link>
          </div>
        </div>

        {/* 2-Column Details */}
        <div className="row g-4 align-items-start">
          {/* Left Column */}
          <div className="col-12 col-lg-7 d-flex flex-column gap-4">
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Delivery &amp; Yard Details</h5>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <div className="ro-dest-box p-3 h-100">
                    <div className="d-flex align-items-start gap-2">
                      <LuMapPin size={16} className="text-green mt-1 flex-shrink-0" />
                      <div>
                        <div className="dash-stat-label">DESTINATION YARD</div>
                        <div className="fw-semibold text-dark fz-13-5">Noida Industrial Hub</div>
                        <div className="dash-stat-sub fz-12">Yard C-12, Sector 62, Noida — 201301</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="ro-dest-box p-3 h-100">
                    <div className="d-flex align-items-start gap-2">
                      <LuClock size={16} className="text-green mt-1 flex-shrink-0" />
                      <div>
                        <div className="dash-stat-label">DELIVERY WINDOW</div>
                        <div className="fw-semibold text-dark fz-13-5">Priority Morning Slot</div>
                        <div className="dash-stat-sub fz-12">10:00 AM – 02:00 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="ro-dest-box p-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2">
                      <LuTruck size={17} className="text-green flex-shrink-0" />
                      <div>
                        <div className="fw-semibold text-dark fz-13">Assigned Bowser: #DL-1GC-4491 (Volvo FM 380)</div>
                        <div className="dash-stat-sub fz-12">Driver: Surinder Pal · +91 98711 02938</div>
                      </div>
                    </div>
                    <span className="dash-state-pill delivered fz-12">• ASSIGNED</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">What Happens Next</h5>
              <div className="d-flex flex-column gap-3">
                {nextSteps.map((item) => (
                  <div key={item.step} className="ro-dest-box p-3 d-flex align-items-start gap-3">
                    <span
                      className={`d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 mo-stage-dot ${
                        item.done ? 'done' : 'pending'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <div className="fw-semibold text-dark fz-13-5">{item.title}</div>
                      <div className="dash-stat-sub fz-12">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-12 col-lg-5 d-flex flex-column gap-4">
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Order &amp; Payment Summary</h5>
              <div className="ro-dest-box p-3 mb-3 d-flex flex-column gap-2">
                <div className="d-flex justify-content-between fz-13">
                  <span className="dash-stat-sub">High-Speed Diesel (HSD) · 1,000 L</span>
                  <strong className="text-dark">₹ 91,080.00</strong>
                </div>
                <div className="d-flex justify-content-between fz-13">
                  <span className="dash-stat-sub">Bulk Commercial Diesel · 2,000 L</span>
                  <strong className="text-dark">₹ 1,82,160.00</strong>
                </div>
                <div className="d-flex justify-content-between fz-13">
                  <span className="dash-stat-sub">Logistics &amp; Pumping</span>
                  <strong className="text-dark">₹ 1,500.00</strong>
                </div>
                <div className="d-flex justify-content-between fz-13 pb-2 border-bottom">
                  <span className="dash-stat-sub">CGST (9%) + SGST (9%)</span>
                  <strong className="text-dark">₹ 28,535.60</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center pt-1">
                  <strong className="text-dark">Total Paid</strong>
                  <strong className="text-green fz-20">₹ 3,03,275.60</strong>
                </div>
              </div>
              <Link
                to="/dispatch/my-orders"
                className="fp-view-btn w-100 d-inline-flex align-items-center justify-content-center py-2 text-decoration-none"
              >
                Go to My Orders
              </Link>
            </div>

            <div className="dash-card">
              <div className="d-flex align-items-start gap-2">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuHeadphones size={17} />
                </div>
                <div>
                  <h6 className="dash-card-heading mb-1">24/7 Operations Desk</h6>
                  <p className="dash-stat-sub mb-2 fz-12">
                    Need gate pass updates or priority slot changes?
                  </p>
                  <div className="text-green fw-bold fz-13">+91 120 499 8200</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Features Strip */}
        <div className="row mt-4">
          {[
            { icon: <LuFlaskConical size={18} />, title: 'BS-VI Lab Certified', desc: 'Direct refinery batch testing' },
            { icon: <LuGauge size={18} />, title: 'Legal Metrology Flow Meters', desc: 'Tamper-proof digital encoders' },
            { icon: <LuFileText size={18} />, title: 'Automated GST E-Invoicing', desc: 'Instant ITC Input Tax Credit Sync' },
            { icon: <LuShieldCheck size={18} />, title: 'PESO Certified Fleet', desc: 'Industrial safety compliance' },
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

export default OrderConfirmed
