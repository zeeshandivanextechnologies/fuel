import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuFlaskConical,
  LuGauge,
  LuShieldCheck,
  LuTruck,
  LuPlus,
  LuMinus,
  LuArrowRight,
  LuArrowLeft,
  LuCircleCheck,
} from 'react-icons/lu'

function ProductDetails() {
  const [quantity, setQuantity] = useState(1000)
  const baseRate = 89.62
  const subtotal = quantity * baseRate
  const gst = subtotal * 0.18
  const total = subtotal + gst

  const formatINR = (num) =>
    num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  const specs = [
    { label: 'DENSITY @ 15°C', value: '832.1 kg/m³' },
    { label: 'CETANE INDEX', value: '≥ 51 (BS-VI)' },
    { label: 'SULFUR CONTENT', value: '< 10 ppm' },
    { label: 'FLASH POINT', value: '> 38°C (PESO)' },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb ro-breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/dispatch/fuel-procurement">Fuel Procurement</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              High-Speed Diesel (HSD)
            </li>
          </ol>
        </nav>

        <div className="row g-4 align-items-start">
          {/* Left: Product Image & Lab Specs */}
          <div className="col-12 col-lg-6 d-flex flex-column gap-4">
            <div className="dash-card p-0 overflow-hidden">
              <img
                src="/diesel_01.png"
                alt="High-Speed Diesel (HSD)"
                className="img-fluid w-100 rounded-3"
              />
            </div>

            <div className="dash-card">
              <h5 className="dash-card-heading mb-3">Lab-Certified Specifications</h5>
              <div className="row g-3">
                {specs.map((sp, idx) => (
                  <div key={idx} className="col-6">
                    <div className="ro-dest-box p-3 h-100">
                      <div className="dash-stat-label mb-1">{sp.label}</div>
                      <div className="fw-semibold text-dark fz-14">{sp.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Pricing & Order Configuration */}
          <div className="col-12 col-lg-6">
            <div className="dash-card">
              <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                <span className="dash-dot-green"></span>
                <span>BS-VI COMMERCIAL GRADE</span>
              </div>
              <h2 className="dash-section-title mb-2">High-Speed Diesel (HSD)</h2>
              <p className="dash-section-sub mb-3">
                Ultra-low sulfur refined diesel engineered for commercial fleets, heavy earthmoving equipment, and industrial DG sets with NABL-certified electronic metering.
              </p>

              <div className="ro-dest-box p-3 mb-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div>
                  <div className="dash-stat-label">REAL-TIME TERMINAL RATE</div>
                  <div className="dash-stat-value text-green">
                    ₹ {baseRate.toFixed(2)} <span className="dash-stat-sub fw-normal">/ Litre</span>
                  </div>
                </div>
                <span className="dash-state-pill delivered fz-12">• IN STOCK AT MATHURA</span>
              </div>

              {/* Quantity Selector */}
              <div className="mb-4">
                <label className="form-label dash-stat-label">SELECT QUANTITY (LITRES)</label>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="fp-view-btn p-2 px-3"
                    onClick={() => setQuantity((q) => Math.max(200, q - 200))}
                  >
                    <LuMinus size={16} />
                  </button>
                  <input
                    type="number"
                    min={200}
                    step={100}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(200, Number(e.target.value) || 200))}
                    className="form-control dash-select text-center fw-bold"
                  />
                  <button
                    type="button"
                    className="fp-view-btn p-2 px-3"
                    onClick={() => setQuantity((q) => q + 200)}
                  >
                    <LuPlus size={16} />
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="ro-dest-box p-3 mb-4 d-flex flex-column gap-2">
                <div className="d-flex justify-content-between fz-13">
                  <span className="dash-stat-sub">Fuel Subtotal ({quantity.toLocaleString('en-IN')} L)</span>
                  <strong className="text-dark">₹ {formatINR(subtotal)}</strong>
                </div>
                <div className="d-flex justify-content-between fz-13 pb-2 border-bottom">
                  <span className="dash-stat-sub">Applicable GST (18% · HSN 2710)</span>
                  <strong className="text-dark">₹ {formatINR(gst)}</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center pt-1">
                  <strong className="text-dark">Estimated Payable</strong>
                  <strong className="text-green fz-20">₹ {formatINR(total)}</strong>
                </div>
                <div className="d-flex align-items-center gap-2 dash-stat-sub fz-12 mt-1">
                  <LuCircleCheck size={14} className="text-green flex-shrink-0" />
                  <span>Includes NABL density &amp; calibration certificate</span>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex flex-column flex-sm-row gap-3">
                <Link
                  to="/dispatch/fuel-procurement"
                  className="fp-view-btn d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 text-decoration-none"
                >
                  <LuArrowLeft size={15} />
                  <span>Back to Catalogue</span>
                </Link>
                <Link
                  to="/dispatch/review-order"
                  className="dash-add-btn d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 text-decoration-none flex-grow-1"
                >
                  <span>Proceed to Review Order</span>
                  <LuArrowRight size={15} />
                </Link>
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
            { icon: <LuTruck size={18} />, title: 'Doorstep Delivery', desc: 'Direct tank & genset fueling' },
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

export default ProductDetails
