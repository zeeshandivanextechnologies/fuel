import { Link } from 'react-router-dom'
import {
  LuPencil,
  LuTruck,
  LuCircleCheck,
  LuFileText,
  LuHeadphones,
  LuMapPin,
  LuCheck,
} from 'react-icons/lu'

function OrderTracking() {
  const timelineSteps = [
    { title: 'Order Placed', sub: '24 Oct 2024, 10:15 AM', status: 'done' },
    { title: 'Payment Verified', sub: 'Completed', status: 'done' },
    { title: 'Terminal Loaded', sub: 'Completed', status: 'active' },
    { title: 'Dispatched', sub: 'Next', status: 'pending' },
    { title: 'Out for Delivery', sub: 'Pending', status: 'pending' },
    { title: 'Delivered & Metered', sub: 'Pending', status: 'pending' },
  ]

  const documents = [
    { name: 'Tax Invoice' },
    { name: 'Delivery Slip' },
    { name: 'Calibration Certificate' },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-2">
          <ol className="breadcrumb ro-breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/dispatch/order-history">My Orders</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              ORD-TORVIX-2024-1024
            </li>
          </ol>
        </nav>

        {/* Top Order Header */}
        <div className="row align-items-center g-3 mb-4">
          <div className="col-12 col-lg-7">
            <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
              <h2 className="dash-section-title mb-0">#ORD-TORVIX-2024-1024</h2>
              <span className="dash-state-pill processing">• PROCESSING</span>
            </div>
            <p className="dash-section-sub mb-0">
              Placed 24 Oct 2024, 10:15 AM · 1,000 L High-Speed Diesel
            </p>
          </div>
          <div className="col-12 col-lg-5 text-lg-end">
            <div className="d-inline-flex flex-wrap gap-2">
              <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1 px-3 py-2">
                <LuPencil size={13} /> Modify order
              </button>
              <button type="button" className="fp-view-btn px-3 py-2">
                Cancel order
              </button>
              <Link to="/dispatch/order-history" className="fp-view-btn px-3 py-2 text-decoration-none">
                All orders
              </Link>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="row g-4 align-items-start">
          {/* LEFT COLUMN */}
          <div className="col-12 col-xl-8 d-flex flex-column gap-4">
            {/* Route & Dispatch Map Card */}
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Route &amp; dispatch</h5>
              <div className="ot-map-box position-relative mb-2">
                <iframe
                  title="Mathura to Noida Dispatch Route"
                  src="https://www.google.com/maps?q=Sector+62,+Noida,+Uttar+Pradesh+201301&output=embed"
                  className="w-100 h-100 border-0"
                  style={{ minHeight: '280px', display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <span className="ro-geofence-pill position-absolute">
                  • Depot: Mathura Dispatch Terminal
                </span>
                <span className="ot-dest-pill position-absolute d-inline-flex align-items-center gap-1">
                  <LuMapPin size={12} className="text-danger" /> Noida Hub (Bay 4)
                </span>
              </div>
              <div className="dash-stat-sub">
                Live GPS tracking starts once the bowser is dispatched from the terminal.
              </div>
            </div>

            {/* Dispatch Timeline Card */}
            <div className="dash-card">
              <h5 className="dash-card-heading mb-4">Dispatch timeline</h5>
              <div className="ot-timeline d-flex flex-column">
                {timelineSteps.map((step, idx) => (
                  <div key={step.title} className={`ot-timeline-item ${step.status} d-flex align-items-start gap-3 position-relative`}>
                    <div className={`ot-step-icon ${step.status}`}>
                      {step.status === 'done' && <LuCheck size={13} />}
                      {step.status === 'active' && <LuTruck size={13} />}
                      {step.status === 'pending' && <span className="ot-pending-dot"></span>}
                    </div>
                    <div className={idx < timelineSteps.length - 1 ? 'pb-4' : ''}>
                      <div className="dash-loc-name">{step.title}</div>
                      <div className="dash-stat-sub">{step.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items & Pricing Card */}
            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Items &amp; pricing</h5>

              <div className="ro-dest-box d-flex align-items-center justify-content-between mb-3">
                <div>
                  <div className="dash-loc-name">High-Speed Diesel (HSD)</div>
                  <div className="dash-stat-sub">1,000 L @ ₹ 89.62 / L</div>
                </div>
                <strong style={{ fontSize: '14px' }}>₹89,620.00</strong>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Fuel Subtotal (1,000 Litres)</span>
                  <strong>₹89,620.00</strong>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Bowser Logistics &amp; Metering</span>
                  <span className="dash-pill-green">FREE (Enterprise Tier)</span>
                </div>
                <div className="d-flex justify-content-between dash-sum-row pb-3 border-bottom-light">
                  <span>Applicable GST (18% · HSN 2710)</span>
                  <strong>₹16,131.60</strong>
                </div>
              </div>

              <div className="d-flex align-items-end justify-content-between flex-wrap gap-2">
                <div>
                  <h5 className="dash-card-heading mb-1">Gross payable</h5>
                  <div className="dash-stat-sub">
                    Payment: <strong className="text-dark">Enterprise Credit Line</strong>
                  </div>
                </div>
                <div className="text-end">
                  <div className="dash-total-val" style={{ fontSize: '22px' }}>₹1,05,751.60</div>
                  <div className="dash-helper-text">Inclusive of GST, terminal cess &amp; calibrated telemetry</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-12 col-xl-4 d-flex flex-column gap-3">
            {/* Bowser & Crew Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center gap-2 mb-2">
                <LuTruck size={16} className="text-green" />
                <h6 className="dash-card-heading mb-0">Bowser &amp; crew</h6>
              </div>
              <p className="dash-stat-sub mb-0">
                A bowser and crew are assigned when the batch is loaded at the terminal.
              </p>
            </div>

            {/* Delivery Details Card */}
            <div className="dash-card">
              <h6 className="dash-card-heading mb-3">Delivery details</h6>
              <div className="mb-3">
                <div className="dash-rate-label mb-1">DESTINATION</div>
                <div className="dash-loc-name">Noida Hub (Bay 4)</div>
                <div className="dash-stat-sub">Bay 4, Sector 62</div>
              </div>
              <div className="mb-3">
                <div className="dash-rate-label mb-1">DELIVERY WINDOW</div>
                <div className="dash-loc-name">26 Oct 2024 · 10:00 AM - 02:00 PM</div>
              </div>
              <div>
                <div className="dash-rate-label mb-1">BILLING ENTITY</div>
                <div className="dash-loc-name">Malhotra Heavy Infra &amp; Fleet Operations Pvt. Ltd.</div>
                <div className="dash-stat-sub">GSTIN 09AAACN4821P1ZT</div>
              </div>
            </div>

            {/* Quality Batch Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center gap-2 mb-2">
                <LuCircleCheck size={16} className="text-green" />
                <h6 className="dash-card-heading mb-0">Quality batch</h6>
              </div>
              <div className="dash-loc-name mb-1">Certificate #Q-8821</div>
              <div className="dash-stat-sub">
                Density 832.4 kg/m³ @ 15°C · Flash point &gt; 38°C · BS-VI sulphur &le; 10 mg/kg
              </div>
            </div>

            {/* Documents Card */}
            <div className="dash-card">
              <h6 className="dash-card-heading mb-3">Documents</h6>
              <div className="d-flex flex-column gap-2">
                {documents.map((doc) => (
                  <div key={doc.name} className="ro-hub-pill d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                      <LuFileText size={15} className="text-green" />
                      <span className="dash-loc-name">{doc.name}</span>
                    </div>
                    <a href="javascript:void(0)" className="dash-audit-link">Download</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Need Help Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center gap-2 mb-2">
                <LuHeadphones size={16} className="text-green" />
                <h6 className="dash-card-heading mb-0">Need help?</h6>
              </div>
              <p className="dash-stat-sub mb-2">
                Our dispatch desk is available 24/7 for gate, security or delivery changes.
              </p>
              <strong className="text-green" style={{ fontSize: '13px' }}>+91 120 499 8200</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderTracking
