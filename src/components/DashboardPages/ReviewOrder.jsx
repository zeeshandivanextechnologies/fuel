import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlus } from 'react-icons/fa'
import {
  LuCheck,
  LuPlus,
  LuMinus,
  LuTrash2,
  LuMapPin,
  LuCalendar,
  LuClock,
  LuFileText,
  LuShieldCheck,
  LuArrowRight,
  LuFuel,
  LuFlaskConical,
  LuGauge,
  LuHeadphones,
  LuInfo,
} from 'react-icons/lu'

function ReviewOrder() {
  const [activeStep, setActiveStep] = useState(2)
  const [qty1, setQty1] = useState(1000)
  const [qty2, setQty2] = useState(2000)
  const [deliveryDate, setDeliveryDate] = useState('2026-10-25')
  const [dispatchWindow, setDispatchWindow] = useState('10:00 AM - 02:00 PM (Priority Morning Slot)')
  const [poNumber, setPoNumber] = useState('PO-TORVIX-2024-8841')
  const [costCenter, setCostCenter] = useState('Fleet Logistics Division 04')
  const [instructions, setInstructions] = useState(
    'Enter via Gate 3 south weighbridge. Bowser nozzle requires standard 2-inch camlock coupling for bulk tank manifold.'
  )

  const rate1 = 89.62
  const rate2 = 87.40
  const line1 = qty1 * rate1
  const line2 = qty2 * rate2
  const subtotal = line1 + line2
  const totalLitres = qty1 + qty2
  const gst = subtotal * 0.18
  const rebate = qty2 >= 2000 ? line2 * 0.05 : 0
  const grandTotal = subtotal + gst - rebate

  const formatINR = (num) =>
    num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  const bottomFeatures = [
    {
      icon: <LuFlaskConical size={16} />,
      title: 'Lab-Certified BS-VI',
      sub: 'Batch density & sulfur test certificate with invoice',
    },
    {
      icon: <LuGauge size={16} />,
      title: 'Zero-Tamper Flow Meter',
      sub: 'Legal metrology approved electronic calibration',
    },
    {
      icon: <LuFileText size={16} />,
      title: 'Automated E-Invoicing',
      sub: 'Instant GST input credit integration via API',
    },
    {
      icon: <LuHeadphones size={16} />,
      title: '24/7 Operations Desk',
      sub: 'Direct telemetry & driver phone dispatch bridge',
    },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">

        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb ro-breadcrumb mb-0">
            <li className="breadcrumb-item">
              <a href="javascript:void(0)">Order Fuel</a>
            </li>
            <li className="breadcrumb-item active">
              <a href="javascript:void(0)">Cart & Checkout</a>
            </li>
            <li className="breadcrumb-item " aria-current="page">
              Final Confirmation
            </li>
          </ol>
        </nav>

        {/* Page Header & Stepper */}
        <div className="row align-items-center  mb-4">
          <div className="col-lg-7">
            <div className="dash-pill-greens d-inline-flex align-items-center gap-2 mb-2">
              <span className="dash-dot-green"></span>
              <span className='fz-12 fw-700'>INDUSTRIAL FUEL DISPATCH</span>
            </div>
            <h2 className="dash-section-title mb-1 fz-32">Review Your Order</h2>
            <p className="dash-section-sub mb-0">
              Confirm your fuel quantities, delivery destination, and specialized bowser schedule before proceeding to terminal billing.
            </p>
          </div>
          <div className="col-lg-5 text-lg-end">
            <div className="ro-stepper d-inline-flex align-items-center gap-2 flex-wrap">
              <Link
                to="/dispatch/fuel-procurement"
                className="ro-step done d-inline-flex align-items-center gap-1"
              >
                <span className='done-check'><LuCheck size={12} /></span> 1. Select Fuel
              </Link>
              <span className="ro-step-line"></span>
              <Link
                to="/dispatch/review-order"
                className="ro-step active d-inline-flex align-items-center gap-1"
              >
                <span className='done-check'>2</span> Review Order
              </Link>
              <span className="ro-step-line"></span>
              <Link
                to="/dispatch/complete-payment"
                className="ro-step d-inline-flex align-items-center gap-1"
              >
                <span className='done-check wait-check'>3</span> Payment
              </Link>
            </div>
          </div>
        </div>


        <div className="row align-items-start">
          <div className="col-xl-8 d-flex flex-column gap-4">
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 order-items-cards">
                <div className="d-flex align-items-center gap-2">
                  <div className="dash-stat-icon">
                    <LuFuel size={17} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Order Items</h5>
                    <div className="dash-stat-sub fw-600">2 FUEL SPECIFICATIONS ALLOCATED</div>
                  </div>
                </div>
                <a href="javascript:void(0)" className="dash-audit-link d-inline-flex align-items-center gap-1">
                  <LuPlus size={14} /> Add Another Grade
                </a>
              </div>

              {/* Item 1 */}
              <div className="ro-item-box mb-3">
                <div className="row align-items-center">
                  <div className="col-lg-3 mb-3">
                    <div className="dash-fuel-img-box position-relative">
                      <img src="/offer_01.png" alt="High-Speed Diesel (HSD)" className="img-fluid w-100 dash-fuel-img" />
                      <span className="dash-img-badge position-absolute">BS-VI</span>
                    </div>
                  </div>
                  <div className="col-lg-9 mb-3">
                    <div className="d-flex align-items-start justify-content-between gap-2">
                      <div>
                        <span className="dash-diesel-pill green-pill">DIESEL · BS-VI</span>
                        <span className="dash-diesel-pill gray-pill">#TOR-HSD-101</span>
                      </div>
                      <button type="button" className="ro-trash-btn" aria-label="Remove item">
                        <LuTrash2 size={15} />
                      </button>
                    </div>
                    <h6 className="dash-fuel-title mb-1 fw-800">High-Speed Diesel (HSD)</h6>
                    <p className="dash-fuel-desc mb-1">
                      Ultra-low sulfur commercial diesel for fleets, backup generators &amp; heavy earthmoving machinery. Direct refinery certified.
                    </p>
                    <div className="supplier-rate mb-2">
                      <h6>SUPPLIER TERMINAL RATE: <span className="terminal-rate">₹ {rate1.toFixed(2)}</span> <span className='liter-unit'>/ Litre</span></h6>
                    </div>
                  </div>

                  <div className='col-lg-12'>
                    <div className=" quick-select">
                      <div className="d-flex align-items-center flex-wrap gap-1">
                        <span className="dash-select-text me-1">Quick Select:</span>
                        {[500, 1000, 2500, 5000].map((val) => (
                          <button
                            key={val}
                            type="button"
                            className={`ro-quick-pill ${qty1 === val ? 'active' : ''}`}
                            onClick={() => setQty1(val)}
                          >
                            {val.toLocaleString('en-IN')} L
                          </button>
                        ))}
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <div className=" add-remove-box">
                          <button type="button" className="add-new-btn" onClick={() => setQty1((q) => Math.max(200, q - 100))}>
                            <LuMinus size={12} />
                          </button>
                          <span className="terminal-rate fw-700">{qty1.toLocaleString('en-IN')} <span className='liter-unit'>Litres</span> </span>
                          <button type="button" className="add-new-btn" onClick={() => setQty1((q) => q + 100)}>
                            <LuPlus size={12} />
                          </button>
                        </div>
                        <div className="text-end">
                          <div className="dash-rate-label">LINE AMOUNT</div>
                          <div className="terminal-rate fw-700 fz-22">₹ {formatINR(line1)}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Item 2 */}
              <div className="ro-item-box">
                <div className="row align-items-center">
                  <div className="col-lg-3 mb-3">
                    <div className="dash-fuel-img-box position-relative">
                      <img src="/offer_02.png" alt="Bulk Diesel Supply" className="img-fluid w-100 dash-fuel-img" />
                      <span className="dash-img-badge position-absolute">TIER-1 BULK</span>
                    </div>
                  </div>

                  <div className="col-lg-9 mb-3">
                    <div className="d-flex align-items-start justify-content-between gap-2">
                      <div>
                        <span className="dash-diesel-pill gray-bulk me-2">BULK PROCUREMENT</span>
                        <span className="dash-diesel-pill gray-pill">#TOR-BULK-500</span>
                      </div>
                      <button type="button" className="ro-trash-btn" aria-label="Remove item">
                        <LuTrash2 size={15} />
                      </button>
                    </div>
                    <h6 className="dash-fuel-title mb-1 fw-800">Bulk Diesel Supply (Dedicated Bowser)</h6>
                    <p className="dash-fuel-desc mb-1">
                      Direct high-capacity bowser transfer for storage tank replenishment with calibrated high-flow electronic dispensing meter.
                    </p>
                    <div className="supplier-rate mb-2">
                      <h6 className="dash-stat-sub">
                        TIERED VOLUME PRICING: <span className="terminal-rate">₹ {rate2.toFixed(2)}</span> <span className='liter-unit'>/ Litre</span>
                      </h6>
                      <span className="dash-pill-green">2.5% Bulk Rebate Applied</span>
                    </div>

                    
                  </div>


                  <div className='col-lg-12'>
                    <div className="quick-select">
                      <div className="d-flex align-items-center flex-wrap gap-1">
                        <span className="dash-select-text me-1">Quick Select:</span>
                        {[1000, 2000, 3500, 5000].map((val) => (
                          <button
                            key={val}
                            type="button"
                            className={`ro-quick-pill ${qty2 === val ? 'active' : ''}`}
                            onClick={() => setQty2(val)}
                          >
                            {val.toLocaleString('en-IN')} L
                          </button>
                        ))}
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <div className="add-remove-box">
                          <button type="button" className="add-new-btn" onClick={() => setQty2((q) => Math.max(500, q - 500))}>
                            <LuMinus size={12} />
                          </button>
                          <span className="terminal-rate fw-700">{qty2.toLocaleString('en-IN')}  <span className='liter-unit'>Litres</span> </span>
                          <button type="button" className="add-new-btn" onClick={() => setQty2((q) => q + 500)}>
                            <LuPlus size={12} />
                          </button>
                        </div>
                        <div className="text-end">
                          <div className="dash-rate-label">LINE AMOUNT</div>
                          <div className="terminal-rate fw-700 fz-22">₹ {formatINR(line2)}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Delivery Destination Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div className="map-pin-sm">
                    <LuMapPin size={17} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Delivery Destination</h5>
                    <div className="dash-stat-sub">Geo-verified unloading facility &amp; receiver credentials</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <a href="javascript:void(0)" className="fp-specs-link fz-14 clr">Change Address</a>
                  <button type="button" className="fp-view-btn d-flex align-items-center gap-1"><FaPlus /> Add New</button>
                </div>
              </div>

              <div className="row align-items-stretch">
                <div className="col-md-7">
                  <div className="ro-dest-box h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                        <h6 className="mission-card-title fz-16 fw-800 mb-0">Noida Industrial Hub (Primary Depot)</h6>
                        <span className="dash-primary-badge">DEFAULT</span>
                      </div>
                      <p className="dash-fuel-desc mb-0 fz-14">
                        Sector 62, Yard C-12, Phase II Industrial Corridor, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301
                      </p>
                    </div>
                    <div className='yard-offer-box'>
                        <div className="row">
                      <div className="col-lg-6">
                        <div className="documentary-tag ">YARD OFFICER</div>
                        <div className="dash-loc-name fz-14">Rajesh Kumar</div>
                      </div>
                      <div className="col-lg-6">
                        <div className="documentary-tag">CONTACT TERMINAL</div>
                        <div className="dash-loc-name">+91 98110 24890</div>
                      </div>
                    </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-5">
                  <div className="ro-map-box position-relative h-100">
                    <iframe
                      title="Noida Sector 62 Geo-Fence Map"
                      src="https://www.google.com/maps?q=Sector+62,+Noida,+Uttar+Pradesh+201301&output=embed"
                      className="w-100 h-100 ro-map-img border-0"
                      style={{ minHeight: '175px' }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <h6 className="ro-geofence-pill position-absolute "> Verified Geo-Fence #ND-62</h6>
                    <div className="ro-map-overlay position-absolute">
                      <div className="dash-stat-sub text-white-50">Bowser Clearance</div>
                      <div className="text-white fw-bold" style={{ fontSize: '12px' }}>12-Wheeler Tanker Compatible</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Schedule Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="map-pin-sm">
                  <LuCalendar size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-0">Delivery Schedule</h5>
                  <div className="dash-stat-sub">Reserve priority slot for calibrated bowser dispatch</div>
                </div>
              </div>

              <div className="row  mb-3">
                <div className="col-md-6">
                  <label className="dash-form-label mb-1">Target Delivery Date</label>
                  <div className="dash-slot-box d-flex align-items-center gap-2">
                    <LuCalendar size={14} className="text-muted flex-shrink-0" />
                    <input
                      type="date"
                      className="dash-slot-input"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className=" col-md-6">
                  <label className="dash-form-label mb-1">Preferred Dispatch Window</label>
                  <div className="dash-slot-box d-flex align-items-center gap-2">
                    <LuClock size={14} className="text-muted flex-shrink-0" />
                    <select
                      className="dash-slot-input"
                      value={dispatchWindow}
                      onChange={(e) => setDispatchWindow(e.target.value)}
                    >
                      <option>10:00 AM - 02:00 PM (Priority Morning Slot)</option>
                      <option>02:00 PM - 06:00 PM (Afternoon Slot)</option>
                      <option>08:00 PM - 11:00 PM (Night Fleet Refill)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="fp-bulk-note d-flex align-items-start gap-2">
                <LuInfo size={15} className="text-green flex-shrink-0 mt-1" />
                <span>
                  Delivery slots are guaranteed subject to terminal density and real-time transit telemetry confirmation from our Central Logistics Control room.
                </span>
              </div>
            </div>

            {/* Procurement & Invoicing Details Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div className="dash-stat-icon">
                    <LuFileText size={17} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Procurement &amp; Invoicing Details</h5>
                    <div className="dash-stat-sub">Enterprise PO references and custom handling instructions</div>
                  </div>
                </div>
                <span className="tier-bagde">ENTERPRISE TIER</span>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <div className="d-flex justify-content-between mb-1">
                    <label className="dash-form-label mb-0">Purchase Order (PO) Number</label>
                    <span className="dash-helper-text">Optional</span>
                  </div>
                  <input
                    type="text"
                    className="form-control dash-select"
                    value={poNumber}
                    onChange={(e) => setPoNumber(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-6">
                  <div className="d-flex justify-content-between mb-1">
                    <label className="dash-form-label mb-0">Cost Center / Project Code</label>
                    <span className="dash-helper-text">Optional</span>
                  </div>
                  <input
                    type="text"
                    className="form-control dash-select"
                    value={costCenter}
                    onChange={(e) => setCostCenter(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="dash-form-label mb-1">Special Delivery Instructions</label>
                <textarea
                  rows="2"
                  className="form-control dash-select"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ORDER SUMMARY */}
          <div className="col-12 col-xl-4 d-flex flex-column gap-3">
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <h5 className="dash-card-heading mb-0">Order Summary</h5>
                  <span className="fp-count-pill py-1">2 Items</span>
                </div>
                <a href="javascript:void(0)" className="fp-specs-link clr fz-12">Edit Cart</a>
              </div>

              <div className="ro-hub-pill d-flex align-items-center gap-2 mb-3">
                <div className="dash-user-avatar d-flex align-items-center justify-content-center" >
                  <LuMapPin size={15} />
                </div>
                <div>
                  <div className="dash-loc-name">Noida Hub Yard C-12</div>
                  <div className="dash-stat-sub">{deliveryDate} · 10:00 - 14:00</div>
                </div>
              </div>

              <div className="mb-3 fp-order-summary-box">
                <div className="d-flex justify-content-between ">
                  <span className='fuel-list'>Fuel Subtotal ({totalLitres.toLocaleString('en-IN')} Litres)</span>
                  <h6>₹ {formatINR(subtotal)}</h6>
                </div>
                <div className="d-flex justify-content-between ">
                  <span className='fuel-list'>Bowser Logistics &amp; Metering</span>
                  <h6 className="clr">FREE (Enterprise Tier)</h6>
                </div>
                <div className="d-flex justify-content-between ">
                  <span className='fuel-list'>Applicable GST (18%)</span>
                  <h6>₹ {formatINR(gst)}</h6>
                </div>
                <div className="d-flex justify-content-between  pb-3">
                  <span className='fuel-list clr'>Bulk Volume Rebate (5% on 2,000L+)</span>
                  <h6 className="clr">- ₹ {formatINR(rebate)}</h6>
                </div>
                <div className="d-flex align-items-center justify-content-between  quick-select mb-3">
                  <div>
                    <h6 className="dash-card-heading mb-0 fz-18 fw-800">Grand Total</h6>
                    <div className="dash-helper-text">Inclusive of GST, terminal cess &amp; telemetry</div>
                  </div>
                  <h5 className="title fz-30 fw-700 clr mb-0">₹ {formatINR(grandTotal)}</h5>
                </div>
              </div>

              <button type="button" className="btn-authorize w-100 d-flex align-items-center justify-content-center gap-2 mb-3">
                <span>Proceed to Payment</span>
                <LuArrowRight size={16} />
              </button>

              <button type="button" className="fp-view-btn py-2 w-100 mb-3">
                Generate Formal Pro-Forma Quote (PDF)
              </button>

              <div className="fp-bulk-note d-flex align-items-center gap-2">
                <LuShieldCheck size={15} className="text-green flex-shrink-0" />
                <span>Enterprise TLS Encrypted Checkout · Automated GST Compliant Invoicing</span>
              </div>
            </div>

            <div className="dash-card p-3 d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2">
                <span className="dash-dot-green"></span>
                <div>
                  <div className="dash-loc-name fz-14">Terminal Stock Active</div>
                  <div className="dash-stat-sub fz-12">Mathura - Noida Bulk Pipeline</div>
                </div>
              </div>
              <span className="dash-helper-text clr fz-14">99.8% AVAILABILITY</span>
            </div>
          </div>
        </div>

        {/* Bottom 4 Features Strip */}
        <div className="row mt-4">
          {bottomFeatures.map((item, idx) => (
            <div key={idx} className="col-lg-3 col-md-6 col-sm-12 mb-3">
              <div className="fuel-quality-box">
                <div className="fuel-quality-icon-box">
                  <span>{item.icon}</span>
                </div>
                <div className="fuel-quality-content">
                  <h5>{item.title}</h5>
                  <p>{item.sub}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReviewOrder
