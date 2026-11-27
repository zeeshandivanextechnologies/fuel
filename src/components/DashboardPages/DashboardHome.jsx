import { useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import {
  LuTruck,
  LuPackageCheck,
  LuMapPin,
  LuCheck,
  LuPlus,
  LuMinus,
  LuArrowRight,
  LuArrowUpRight,
  LuCalendar,
  LuClock,
  LuShieldCheck,
  LuFuel,
  LuPencil,
} from 'react-icons/lu'
import { Link } from 'react-router-dom'

function DashboardHome() {
  const [fuelFilter, setFuelFilter] = useState('All Grades')
  const [selectedLocation, setSelectedLocation] = useState(0)
  const [selectedGrade, setSelectedGrade] = useState('High-Speed Diesel (BS-VI)')
  const [quantity, setQuantity] = useState(1000)

  const baseRate = 89.62
  const subtotal = quantity * baseRate
  const gst = subtotal * 0.18
  const total = subtotal + gst

  const formatINR = (num) =>
    num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  const locations = [
    {
      name: 'Noida Industrial Hub',
      tag: 'PRIMARY',
      address: 'Sector 62, Yard C-12',
    },
    {
      name: 'Manesar Fleet Yard',
      tag: '',
      address: 'Secondary Depot',
    },
  ]

  const fuelCards = [
    {
      id: 'hsd',
      category: 'Diesel',
      img: '/offer_01.png',
      imgBadge: 'BS-VI',
      pill: 'POPULAR CHOICE',
      pillType: 'yellow',
      title: 'High-Speed Diesel (HSD)',
      sub: 'BS-VI Standard • Commercial Grade • Precision Metered',
      desc: 'Ultra-low sulfur refined fuel for commercial fleets,...',
      meta: 'Min. Order: 200 L • Cetane Index ≥ 51',
      rateLabel: 'REAL-TIME TERMINAL RATE',
      rate: '₹ 89.62',
      rateUnit: '/ L',
      btnText: 'Add to Order',
      btnDark: true,
    },
    {
      id: 'bulk',
      category: 'Bulk Supply',
      img: '/offer_02.png',
      imgBadge: 'BULK',
      pill: 'BULK PROCUREMENT',
      pillType: 'gray',
      title: 'Bulk Diesel Supply',
      sub: 'High-Flow Bowser • Direct Tank Drop • Certified Density',
      desc: 'Direct bowser transfer engineered for...',
      meta: 'Tiered Volume Rebates • High-Flow Nozzle',
      rateLabel: 'VOLUME SCALE RATE',
      rate: 'Tiered Pricing',
      rateUnit: '',
      btnText: 'Add to Order',
      btnDark: true,
    },
    {
      id: 'industrial',
      category: 'Bulk Supply',
      img: '/offer_03.png',
      imgBadge: 'ENTERPRISE',
      pill: 'ANNUAL CONTRACT',
      pillType: 'gray',
      title: 'Industrial Fuel Supply',
      sub: 'Automated Replenishment • IoT Telemetry • Fixed Schedule',
      desc: 'Custom supply agreements with dedicated bowser...',
      meta: 'Dedicated Fleet Tankers • 24/7 Priority SLA',
      rateLabel: 'CONTRACT SLA',
      rate: 'Custom Terms',
      rateUnit: '',
      btnText: 'Request Quote',
      btnDark: false,
    },
  ]

  const filteredFuels =
    fuelFilter === 'All Grades'
      ? fuelCards
      : fuelCards.filter((f) => f.category === fuelFilter)

  const recentOrders = [
    {
      id: 'ORD-1024',
      product: 'High-Speed Diesel (HSD)',
      spec: 'BS-VI Standard',
      volume: '1,000 L',
      terminal: 'Noida Hub (Bay 4)',
      time: '24 Oct 2024, 10:15 IST',
      state: 'Processing',
      action: 'Track Bowser',
      actionType: 'track',
    },
    {
      id: 'ORD-1023',
      product: 'Bulk Diesel Supply',
      spec: 'High-flow bowser drop',
      volume: '2,500 L',
      terminal: 'Manesar Depot Yard',
      time: '21 Oct 2024, 16:42 IST',
      state: 'Delivered',
      action: 'Invoice',
      actionType: 'invoice',
    },
    {
      id: 'ORD-1022',
      product: 'High-Speed Diesel (HSD)',
      spec: 'Generator reserve batch',
      volume: '500 L',
      terminal: 'Noida Hub (Tower B)',
      time: '18 Oct 2024, 09:00 IST',
      state: 'Scheduled',
      action: 'Modify',
      actionType: 'modify',
    },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        <div className="row  align-items-start mb-3">
  
          <div className=" col-lg-4 col-xl-3 mb-3">

            <div className="dash-card mb-3">
              <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                <span className="dash-dot-green"></span>
                <span>BUSINESS ACCOUNT</span>
              </div>
              <h4 className="dash-greeting-title mb-2">Good morning, Vikram</h4>
              <p className="dash-greeting-sub mb-2">
                Manage your fuel procurement and <span className='d-lg-block d-sm-inline'>automated site drops.</span>
              </p>
              <div className="d-flex align-items-center justify-content-between border-top-light">
                <span className="dash-tier-text d-inline-flex align-items-center gap-1">
                  <LuShieldCheck size={14} className="text-green" />
                  Tier 1 Enterprise Allocation
                </span>
                <Link to="#" className="dash-active-tag">ACTIVE</Link>
              </div>
            </div>

            {/* 3 Stat Cards */}
            <div className="dash-stat-card d-flex align-items-center gap-3 mb-3">
              <div className="dash-stat-icon">
                <LuTruck size={18} />
              </div>
              <div>
                <div className="dash-stat-num">02</div>
                <div className="dash-stat-label">Active Orders</div>
                <div className="dash-stat-sub">Currently Processing</div>
              </div>
            </div>

            <div className="dash-stat-card d-flex align-items-center gap-3 mb-3">
              <div className="dash-stat-icon">
                <LuPackageCheck size={18} />
              </div>
              <div>
                <div className="dash-stat-num">34</div>
                <div className="dash-stat-label">Completed Orders</div>
                <div className="dash-stat-sub">This Quarter</div>
              </div>
            </div>

            <div className="dash-stat-card d-flex align-items-center gap-3 mb-3">
              <div className="dash-stat-icon">
                <LuMapPin size={18} />
              </div>
              <div>
                <div className="dash-stat-num">04</div>
                <div className="dash-stat-label">Saved Locations</div>
                <div className="dash-stat-sub">Registered Industrial Sites</div>
              </div>
            </div>

            {/* Delivery Locations Card */}
            <div className="dash-card mb-3">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h6 className="dash-card-heading mb-0">Delivery Locations</h6>
                <Link to="#" className="dash-active-count">2 ACTIVE</Link>
              </div>

              <div className="d-flex flex-column gap-2 mb-3">
                {locations.map((loc, idx) => {
                  const isActive = selectedLocation === idx
                  return (
                    <div
                      key={idx}
                      className={`dash-loc-item d-flex align-items-center justify-content-between ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedLocation(idx)}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="dash-loc-pin">
                          <LuMapPin size={14} />
                        </div>
                        <div>
                          <div className="d-flex align-items-center gap-1">
                            <span className="dash-loc-name">{loc.name}</span>
                            {isActive && <span className="dash-primary-badge">{loc.tag || 'PRIMARY'}</span>}
                          </div>
                          <div className="dash-loc-addr">{loc.address}</div>
                        </div>
                      </div>
                      <div className={`dash-loc-check ${isActive ? 'checked' : ''}`}>
                        {isActive && <LuCheck size={14} />}
                      </div>
                    </div>
                  )
                })}
              </div>

              <button type="button" className="dash-manage-btn w-100">
                + Manage Delivery Endpoints
              </button>
            </div>
          </div>

      
          <div className="col-lg-8 col-xl-5 ">
            {/* Choose Your Fuel Header */}
            <div className="dash-card mb-3">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                <div>
                  <div className="dash-kicker mb-1">FUEL PROCUREMENT</div>
                  <h3 className="dash-section-title mb-1">Choose Your Fuel</h3>
                  <p className="dash-section-sub mb-0">
                    Explore certified fuel grades for your operational requirements.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="dash-filter-tabs d-inline-flex p-1">
                  {['All Grades', 'Diesel', 'Bulk Supply'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`dash-filter-btn ${fuelFilter === tab ? 'active' : ''}`}
                      onClick={() => setFuelFilter(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Fuel Grade Cards */}
            {filteredFuels.map((fuel) => (
              <div key={fuel.id} className="dash-fuel-card mb-3">
                <div className="row align-items-center">
                  <div className="col-12 col-sm-4">
                    <div className="dash-fuel-img-box position-relative">
                      <img src={fuel.img} alt={fuel.title} className="img-fluid w-100 dash-fuel-img" />
                      <span className="dash-img-badge position-absolute">{fuel.imgBadge}</span>
                    </div>
                  </div>
                  <div className="col-12 col-sm-8">
                    <div className="d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <span className={`dash-fuel-pill ${fuel.pillType} mb-2 d-inline-block`}>
                          {fuel.pill}
                        </span>
                        <h5 className="dash-fuel-title mb-1">{fuel.title}</h5>
                        <div className="dash-fuel-sub mb-1">{fuel.sub}</div>
                        <p className="dash-fuel-desc mb-1">{fuel.desc}</p>
                        <div className="dash-fuel-meta">{fuel.meta}</div>
                      </div>

                      <div className="text-end flex-shrink-0">
                        <div className="dash-rate-label">{fuel.rateLabel}</div>
                        <div className="dash-rate-val mb-2">
                          {fuel.rate} <span className="dash-rate-unit">{fuel.rateUnit}</span>
                        </div>
                        <button
                          type="button"
                          className={fuel.btnDark ? 'dash-add-btn' : 'dash-quote-btn'}
                        >
                          {fuel.btnText} <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-xl-4">
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div className="dash-stat-icon">
                    <LuFuel size={18} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Quick Order</h5>
                    <div className="dash-stat-sub">Direct fuel procurement</div>
                  </div>
                </div>
                <span className="dash-express-badge">EXPRESS DISPATCH</span>
              </div>

              {/* Select Fuel Grade */}
              <div className="mb-3">
                <label className="dash-form-label mb-1">Select Fuel Grade</label>
                <select
                  className="form-select dash-select"
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                >
                  <option value="High-Speed Diesel (BS-VI)">High-Speed Diesel (BS-VI)</option>
                  <option value="Bulk Diesel Supply">Bulk Diesel Supply</option>
                  <option value="Industrial Fuel Supply">Industrial Fuel Supply</option>
                </select>
                <small className="dash-helper-text">Certified Refinery Standard</small>
              </div>

              {/* Quantity */}
              <div className="mb-3">
                <label className="dash-form-label mb-1">Quantity (Litres)</label>
                <div className="dash-qty-box d-flex align-items-center justify-content-between mb-2">
                  <button
                    type="button"
                    className="dash-qty-btn"
                    onClick={() => setQuantity((q) => Math.max(200, q - 100))}
                  >
                    <LuMinus size={14} />
                  </button>
                  <div className="dash-qty-display">
                    <strong>{quantity.toLocaleString('en-IN')}</strong> <span>Litres</span>
                  </div>
                  <button
                    type="button"
                    className="dash-qty-btn"
                    onClick={() => setQuantity((q) => q + 100)}
                  >
                    <LuPlus size={14} />
                  </button>
                </div>

                <div className="row g-2">
                  {[500, 1000, 2500, 5000].map((val) => (
                    <div key={val} className="col-3">
                      <button
                        type="button"
                        className={`dash-qty-pill w-100 ${quantity === val ? 'active' : ''}`}
                        onClick={() => setQuantity(val)}
                      >
                        {val.toLocaleString('en-IN')} L
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Destination */}
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <label className="dash-form-label mb-0">Delivery Destination</label>
                  <a href="javascript:void(0)" className="dash-add-addr">+ Add Address</a>
                </div>
                <select className="form-select dash-select">
                  <option>Noida Industrial Hub, Sector 62</option>
                  <option>Manesar Fleet Yard, Sector 8</option>
                </select>
              </div>

              {/* Delivery Slot */}
              <div className="mb-3">
                <label className="dash-form-label mb-1">Delivery Slot</label>
                <div className="row ">
                  <div className="col-lg-6 mb-lg-0 mb-3">
                    <div className="dash-slot-box d-flex align-items-center gap-2">
                      {/* <LuCalendar size={14} className="text-muted flex-shrink-0" /> */}
                      <input
                        type="date"
                        className="dash-slot-input"
                        defaultValue="2026-10-24"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 mb-lg-0 mb-3">
                    <div className="dash-slot-box d-flex align-items-center gap-2">
                      {/* <LuClock size={14} className="text-muted flex-shrink-0" /> */}
                      <input
                        type="time"
                        className="dash-slot-input"
                        defaultValue="14:00"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Box */}
              <div className="dash-summary-box mb-3">
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Fuel Quantity</span>
                  <h6>{quantity.toLocaleString('en-IN')} Litres</h6>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Base Rate</span>
                  <h6>₹ {baseRate.toFixed(2)} / L</h6>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Fuel Subtotal</span>
                  <h6>₹ {formatINR(subtotal)}</h6>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Logistics &amp; Metering</span>
                  <h6 className="clr">FREE (Tier 1)</h6>
                </div>
                <div className="d-flex justify-content-between dash-sum-row pb-2 border-bottom-light">
                  <span>Applicable GST (18%)</span>
                  <h6>₹ {formatINR(gst)}</h6>
                </div>
                <div className="d-flex align-items-center justify-content-between pt-2">
                  <div>
                    <div className="dash-total-label">ESTIMATED TOTAL</div>
                    <div className="dash-helper-text">Inclusive of terminal cess</div>
                  </div>
                  <div className="dash-total-val">₹{formatINR(total)}</div>
                </div>
              </div>

              <Link to="/dispatch/review-order" className="btn-authorize w-100 d-flex align-items-center justify-content-center gap-2 mb-2 text-decoration-none">
                <span>Continue to Dispatch Confirmation</span>
                <LuArrowRight size={16} />
              </Link>

              <div className="text-center dash-helper-text">
                Automated telemetry • Calibrated nozzle • ATS verified
              </div>
            </div>
          </div>
        </div>

        <div className="dash-card">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
            <div>
              <h5 className="dash-card-heading mb-1">Recent Dispatch Orders</h5>
              <p className="dash-stat-sub mb-0">
                Real-time status of scheduled, active, and completed fuel deliveries.
              </p>
            </div>
            <Link to="/dispatch/order-history" className="dash-audit-link d-inline-flex align-items-center gap-1">
              <span>View Complete Order Audit</span>
              <LuArrowRight size={14} />
            </Link>
          </div>

          <div className="table-responsive">
            <table className="table dash-orders-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Sr. No.</th>
                  <th>ORDER ID</th>
                  <th>FUEL PRODUCT</th>
                  <th>VOLUME</th>
                  <th>DELIVERY TERMINAL</th>
                  <th>TIMESTAMP</th>
                  <th>DELIVERY STATE</th>
                  <th className="text-end">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((ord, index) => (
                  <tr key={ord.id}>
                    <td>{index + 1}</td>
                    <td className="fw-bold">{ord.id}</td>
                    <td>
                      <div className="fw-semibold text-dark">{ord.product}</div>
                      <div className="dash-stat-sub">{ord.spec}</div>
                    </td>
                    <td className="fw-semibold">{ord.volume}</td>
                    <td>{ord.terminal}</td>
                    <td className="text-muted">{ord.time}</td>
                    <td>
                      <span className={`dash-state-pill ${ord.state.toLowerCase()}`}>
                        {ord.state}
                      </span>
                    </td>
                    <td className="text-end">
                      <a href="javascript:void(0)" className="dash-action-link d-inline-flex align-items-center gap-1">
                        <span>{ord.action}</span>
                        {ord.actionType === 'track' && <LuArrowRight size={13} />}
                        {ord.actionType === 'invoice' && <LuArrowUpRight size={13} />}
                        {ord.actionType === 'modify' && <LuPencil size={12} />}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome
