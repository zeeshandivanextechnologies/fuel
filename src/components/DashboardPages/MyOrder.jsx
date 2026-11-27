import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  LuTruck,
  LuCircleCheck,
  LuClock,
  LuDroplets,
  LuCirclePlus,
  LuSearch,
  LuCalendar,
  LuArrowUpDown,
  LuMapPin,
  LuUserCheck,
  LuEye,
  LuPhone,
  LuArrowRight,
  LuDownload,
  LuFileText,
  LuRotateCcw,
  LuShieldCheck,
  LuHeadphones,
  LuCheck,
  LuLayoutList,
  LuMap,
  LuPanelRightOpen,
  LuInbox,
  LuX,
  LuClipboardCheck,
} from 'react-icons/lu'

const STAT_CARDS = [
  {
    label: 'ACTIVE DELIVERIES',
    value: '02',
    sub: 'En route & preparing',
    icon: LuTruck,
    iconClass: 'mo-stat-green',
  },
  {
    label: 'COMPLETED ORDERS',
    value: '28',
    sub: 'This fiscal quarter',
    icon: LuCircleCheck,
    iconClass: 'mo-stat-green',
  },
  {
    label: 'PENDING ORDERS',
    value: '01',
    sub: 'Awaiting terminal slot',
    icon: LuClock,
    iconClass: 'mo-stat-amber',
  },
  {
    label: 'DISPATCHED VOLUME',
    value: '84,500 L',
    sub: '₹ 74.2L total procurement',
    icon: LuDroplets,
    iconClass: 'mo-stat-green',
  },
]

const DISPATCH_STAGES = [
  { title: 'Order Placed', time: '24 Oct, 14:30', state: 'done' },
  { title: 'Payment Verified', time: '24 Oct, 14:32 (UPI)', state: 'done' },
  { title: 'Terminal Loaded', time: '24 Oct, 17:00 (Depot)', state: 'done' },
  { title: 'Dispatched', time: '25 Oct, 07:15', state: 'done' },
  { title: 'Out for Delivery', time: '8.4 km away · ETA 10:45 AM', state: 'active' },
  { title: 'Delivered & Metered', time: 'Est. 11:15 AM', state: 'pending' },
]

const PAST_ORDERS = [
  {
    id: '#ORD-TORVIX-2024-0842',
    grade: 'High-Speed Diesel (HSD)',
    volume: '2,500 L',
    depot: 'Noida Yard C-12',
    date: '18 Oct 2024',
    value: '₹ 2,24,050.00',
    status: 'DELIVERED',
  },
  {
    id: '#ORD-TORVIX-2024-0731',
    grade: 'Bulk Diesel Supply',
    volume: '4,000 L',
    depot: 'Manesar Depot',
    date: '11 Oct 2024',
    value: '₹ 3,49,600.00',
    status: 'DELIVERED',
  },
  {
    id: '#ORD-TORVIX-2024-0619',
    grade: 'High-Speed Diesel (HSD)',
    volume: '1,500 L',
    depot: 'Okhla Phase II',
    date: '02 Oct 2024',
    value: '₹ 1,34,430.00',
    status: 'DELIVERED',
  },
  {
    id: '#ORD-TORVIX-2024-0550',
    grade: 'Fleet Fuel Supply',
    volume: '3,000 L',
    depot: 'Bhiwadi Logistics Hub',
    date: '24 Sep 2024',
    value: '₹ 2,62,200.00',
    status: 'DELIVERED',
  },
  {
    id: '#ORD-TORVIX-2024-0412',
    grade: 'Industrial Fuel Supply',
    volume: '5,000 L',
    depot: 'Noida Yard C-12',
    date: '14 Sep 2024',
    value: '₹ 4,37,100.00',
    status: 'DELIVERED',
  },
]

const FILTER_TABS = [
  { key: 'all', label: 'All Orders (31)' },
  { key: 'active', label: 'Active (2)' },
  { key: 'pending', label: 'Pending (1)' },
  { key: 'completed', label: 'Completed (28)' },
  { key: 'cancelled', label: 'Cancelled (0)' },
]

const VIEW_TABS = [
  { key: 'default', label: 'Default View (Active & History)', icon: LuLayoutList },
  { key: 'map', label: 'Live Bowsers Telemetry Map', icon: LuMap },
  { key: 'drawer', label: 'Order Details Drawer', icon: LuPanelRightOpen },
  { key: 'empty', label: 'Empty State Preview', icon: LuInbox },
]

function MyOrder() {
  const [activeView, setActiveView] = useState('default')
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showBreakdownModal, setShowBreakdownModal] = useState(false)

  useEffect(() => {
    const val = showBreakdownModal ? 'hidden' : ''
    document.documentElement.style.overflow = val
    document.body.style.overflow = val
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [showBreakdownModal])

  const filteredOrders = PAST_ORDERS.filter((ord) => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return (
      ord.id.toLowerCase().includes(q) ||
      ord.grade.toLowerCase().includes(q) ||
      ord.depot.toLowerCase().includes(q)
    )
  })

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Top Header */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
          <div>
            <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
              <span className="dash-dot-green"></span>
              <span>FLEET LOGISTICS &amp; TELEMETRY</span>
            </div>
            <h2 className="dash-section-title mb-1">My Orders</h2>
            <p className="dash-section-sub mb-0">
              Manage your fuel orders and stay updated on every delivery.
            </p>
          </div>
          <Link
            to="/dispatch/fuel-procurement"
            className="dash-add-btn d-inline-flex align-items-center justify-content-center gap-2 px-3 py-2 text-decoration-none align-self-start align-self-md-center"
          >
            <LuCirclePlus size={16} />
            <span>Place New Order</span>
          </Link>
        </div>

        <div className="row  mb-3">
          {STAT_CARDS.map((card, idx) => {
            const Icon = card.icon
            return (
              <div key={idx} className="col-sm-6 col-xl-3">
                <div className="dash-stat-card h-100 d-flex align-items-start gap-3">
                  <div className={`dash-stat-icon flex-shrink-0 ${card.iconClass}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="dash-stat-label">{card.label}</div>
                    <div className="dash-stat-value">{card.value}</div>
                    <div className="dash-stat-sub">{card.sub}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="dash-card p-2 px-3 mb-3">
          <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-2">
            <div className="d-flex align-items-center flex-wrap gap-1 mo-tab-track">
              {VIEW_TABS.map((tab) => {
                const Icon = tab.icon
                const isActive = activeView === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveView(tab.key)}
                    className={`mo-tab-btn ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={14} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
            <div className="d-inline-flex align-items-center gap-2 px-2">
              <span className="dash-dot-green"></span>
              <span className="dash-stat-sub fz-12">
                Terminal Telemetry Feeds Online
              </span>
            </div>
          </div>
        </div>


         <div className='dash-card p-3 mb-3'>
                <div className='row'>
            <div className='col-lg-8'>
<div className='d-flex align-items-center gap-2 '>
                <div className="position-relative flex-1 mo-search-wrap">
              {/* <LuSearch
                size={15}
                className="position-absolute top-50 translate-middle-y text-muted mo-search-icon"
              /> */}
              <input
                type="text"
                className="form-control dash-select ps-5 mo-search-input"
                placeholder="Search by Order ID, Fuel Grade, or Destination..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="d-flex align-items-center flex-wrap gap-2">
              {FILTER_TABS.map((f) => {
                const isActive = activeFilter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={
                      isActive
                        ? 'dash-add-btn  mo-pill-btn'
                        : 'fp-view-btn  mo-pill-btn'
                    }
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
            </div>
            </div>

            <div className='col-lg-4 '>
                <div className="d-flex align-items-center flex-wrap justify-content-end gap-2">
              <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-2 ">
                <LuCalendar size={14} />
                <span>Last 30 Days</span>
              </button>
              <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-2">
                <LuArrowUpDown size={14} />
                <span>Sort: Newest First</span>
              </button>
            </div>

            </div>

        </div>

        </div>
    

        {activeView === 'empty' || activeFilter === 'cancelled' ? (
          <div className="dash-card p-5 text-center mb-3">
            <div className="dash-stat-icon mx-auto mb-3">
              <LuInbox size={24} />
            </div>
            <h5 className="dash-card-heading mb-2">
              {activeFilter === 'cancelled' ? 'No Cancelled Orders' : 'No Orders Match This Filter'}
            </h5>
            <p className="dash-stat-sub mx-auto mb-3">
              {activeFilter === 'cancelled'
                ? 'You have 0 cancelled fuel dispatches in this billing cycle.'
                : 'Try clearing your search query or place a new automated fuel dispatch order.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveView('default')
                setActiveFilter('all')
              }}
              className="dash-add-btn px-4 py-2 border-0"
            >
              Reset View
            </button>
          </div>
        ) : activeView === 'map' ? (
          <div className="dash-card mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2  mb-3 ">
              <div>
                <h5 className="dash-card-heading mb-1">Live Bowsers Telemetry Map</h5>
                <p className="dash-stat-sub mb-0">
                  Real-time GPS coordinates and terminal dispatch corridors for active units.
                </p>
              </div>
              <span className="dash-state-pill delivered fz-12">• 2 BOWSERS ONLINE</span>
            </div>
            <div className="ot-map-box position-relative mb-3">
              <iframe
                title="Live Bowsers Telemetry Map"
                src="https://www.google.com/maps?q=Sector+62,+Noida,+Uttar+Pradesh+201301&output=embed"
                className="w-100 h-100 border-0 rounded-3"
                loading="lazy"
              />
            </div>
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
              <span className="dash-stat-sub">
                Bowser #DL-1GC-4491 · 8.4 km from Noida Industrial Hub (ETA 10:45 AM)
              </span>
              <Link
                to="/dispatch/order-tracking"
                className="dash-add-btn px-3 py-2 text-decoration-none"
              >
                Open Full Tracking →
              </Link>
            </div>
          </div>
        ) : activeView === 'drawer' ? (
          <div className="dash-card mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 ">
              <div>
                <h5 className="dash-card-heading mb-1">Order Details Breakdown · #ORD-TORVIX-2024-1025</h5>
                <p className="dash-stat-sub mb-0">
                  Itemized fuel procurement, GST e-invoicing, and quality batch certification.
                </p>
              </div>
              <span className="dash-state-pill delivered fz-12">• OUT FOR DELIVERY</span>
            </div>
            <div className="row ">
              <div className="col-md-6 mb-3">
                <div className="ro-dest-box p-3 h-100">
                  <div className="dash-stat-label mb-2">FUEL LINE ITEMS</div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>High-Speed Diesel (HSD) · 1,000 L</span>
                    <strong>₹89,620.00</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Bulk Diesel Supply · 2,000 L</span>
                    <strong>₹1,67,393.22</strong>
                  </div>
                  <div className="d-flex justify-content-between pt-2 border-top">
                    <strong>Total (Incl. 18% GST)</strong>
                    <strong className="text-green">₹3,03,275.60</strong>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="ro-dest-box p-3 h-100">
                  <div className="dash-stat-label mb-2">QUALITY &amp; CALIBRATION</div>
                  <div className="dash-stat-sub mb-1">Batch No: <strong className="text-dark">TOR-BS6-DEL-8921</strong></div>
                  <div className="dash-stat-sub mb-1">Density: <strong className="text-dark">832.1 kg/m³ @ 15°C</strong></div>
                  <div className="dash-stat-sub">Compliance: <strong className="text-dark">BS-VI · PESO Certified</strong></div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Active Deliveries Section */}
            {(activeFilter === 'all' || activeFilter === 'active' || activeFilter === 'pending') && (
              <>
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
              <div className="d-flex align-items-center gap-2">
                <span className="dash-dot-green"></span>
                <h5 className="dash-card-heading mb-0">Active Deliveries</h5>
                <span className="fp-count-pill">2 Dispatches in Progress</span>
              </div>
              <span className="dash-stat-sub">
                Real-time updates every 15s
              </span>
            </div>

            {/* Active Delivery Card */}
            <div className="dash-card mo-active-card mb-3 overflow-hidden">
              {/* Card Header */}
              <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3 ">
                <div>
                  <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                    <h5 className="dash-card-heading mb-0">#ORD-TORVIX-2024-1025</h5>
                    <span className="dash-state-pill delivered fz-12">• OUT FOR DELIVERY</span>
                    <span className="ro-hub-pill px-2 py-1">
                      B2B Commercial
                    </span>
                  </div>
                  <div className="dash-stat-sub d-flex align-items-center flex-wrap gap-2">
                    <span>Ordered: 24 Oct 2024, 02:30 PM</span>
                    <span>•</span>
                    <strong className="text-dark">High-Speed Diesel (HSD) — 1,000 L</strong>
                    <span>+</span>
                    <strong className="text-dark">Bulk Diesel Supply — 2,000 L</strong>
                    <span className="fp-count-pill">Total 3,000 L</span>
                  </div>
                </div>
                <div className="text-md-end">
                  <div className="dash-stat-label">TOTAL ORDER VALUE</div>
                  <div className="dash-stat-value">
                    ₹3,03,275.60
                  </div>
                  <div className="dash-stat-sub">Incl. GST &amp; Terminal Cess</div>
                </div>
              </div>

              {/* 3-Column Info Strip */}
              <div className="ro-dest-box mb-3">
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <div className="d-flex align-items-start gap-2">
                      <LuMapPin size={16} className="text-green mt-1 flex-shrink-0" />
                      <div>
                        <div className="dash-stat-label">DELIVERY LOCATION</div>
                        <div className="fw-semibold text-dark">
                          Noida Industrial Hub
                        </div>
                        <div className="dash-stat-sub">
                          Yard C-12, Sector 62, Gautam Buddha Nagar
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="d-flex align-items-start gap-2">
                      <LuClock size={16} className="text-green mt-1 flex-shrink-0" />
                      <div>
                        <div className="dash-stat-label">DELIVERY WINDOW</div>
                        <div className="fw-semibold text-dark">
                          Today, 25 Oct 2024
                        </div>
                        <div className="dash-stat-sub">
                          10:00 AM – 02:00 PM (Priority Morning Slot)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4 mb-3">
                    <div className="d-flex align-items-start gap-2">
                      <LuUserCheck size={16} className="text-green mt-1 flex-shrink-0" />
                      <div>
                        <div className="dash-stat-label">ASSIGNED UNIT &amp; CREW</div>
                        <div className="fw-semibold text-dark">
                          Bowser #DL-1GC-4491 (Volvo FM 380)
                        </div>
                        <div className="dash-stat-sub">
                          Surinder Pal · <strong className="text-dark">+91 98711 02938</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dispatch Progression */}
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="dash-stat-label mb-0">DISPATCH PROGRESSION</div>
                <span className="text-green fw-semibold">
                  • Stage 5 of 6: En Route to Destination
                </span>
              </div>

              <div className="row  mb-3 ">
                {DISPATCH_STAGES.map((stage, idx) => (
                  <div key={idx} className="col-md-4 col-lg-2">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span
                        className={`d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 mo-stage-dot ${stage.state}`}
                      >
                        {stage.state === 'done' ? (
                          <LuCheck size={13} />
                        ) : stage.state === 'active' ? (
                          <LuTruck size={13} />
                        ) : (
                          <span className="mo-stage-dot-inner" />
                        )}
                      </span>
                      {idx < DISPATCH_STAGES.length - 1 && (
                        <div
                          className={`flex-grow-1 d-none d-lg-block mo-stage-line ${
                            stage.state === 'done' ? 'done' : ''
                          }`}
                        />
                      )}
                    </div>
                    <div
                      className={`fw-semibold fz-12-5 ${
                        stage.state === 'active' ? 'text-green' : 'text-dark'
                      }`}
                    >
                      {stage.title}
                    </div>
                    <div className="dash-stat-sub fz-11">
                      {stage.time}
                    </div>
                  </div>
                ))}
              </div>

              {/* Card Footer Actions */}
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
                <div className="d-flex align-items-center flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBreakdownModal(true)}
                    className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2"
                  >
                    <LuEye size={14} />
                    <span>View Order Breakdown</span>
                  </button>
                  <a
                    href="tel:+919871102938"
                    className="fp-view-btn d-inline-flex align-items-center gap-2  text-decoration-none"
                  >
                    <LuPhone size={14} />
                    <span>Call Driver / Ops Desk</span>
                  </a>
                </div>
                <Link
                  to="/dispatch/order-tracking"
                  className="dash-add-btn d-inline-flex align-items-center justify-content-center gap-2text-decoration-none"
                >
                  <span>Live GPS Telemetry Tracking</span>
                  <LuArrowRight size={14} />
                </Link>
              </div>
            </div>
              </>
            )}

            {/* Order History & Past Dispatches Table */}
            {(activeFilter === 'all' || activeFilter === 'completed') && (
            <div className="dash-card mb-3">
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3 ">
                <div>
                  <h5 className="dash-card-heading mb-1">Order History &amp; Past Dispatches</h5>
                  <p className="dash-stat-sub mb-0">
                    Archived digital delivery notes, NABL calibration logs, and tax invoices.
                  </p>
                </div>
                <button
                  type="button"
                  className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2 align-self-start align-self-sm-center"
                >
                  <LuDownload size={14} />
                  <span>Export CSV / GST Invoices</span>
                </button>
              </div>

              <div className="table-responsive">
                <table className="table dash-orders-table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Sr. No.</th>
                      <th>ORDER ID &amp; FUEL GRADE</th>
                      <th>VOLUME</th>
                      <th>DESTINATION DEPOT</th>
                      <th>DISPATCH DATE</th>
                      <th>INVOICE VALUE</th>
                      <th>STATUS</th>
                      <th className="text-end">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((ord, index) => (
                      <tr key={ord.id} className="">
                        <td>{index + 1}</td>
                        <td className="py-3">
                          <div className="fw-semibold text-dark">
                            {ord.id}
                          </div>
                          <div className="dash-stat-sub">
                            {ord.grade}
                          </div>
                        </td>
                        <td className="py-3 fw-semibold text-dark">
                          {ord.volume}
                        </td>
                        <td className="py-3 dash-stat-sub">
                          {ord.depot}
                        </td>
                        <td className="py-3 dash-stat-sub">
                          {ord.date}
                        </td>
                        <td className="py-3 fw-semibold text-dark">
                          {ord.value}
                        </td>
                        <td className="py-3">
                          <span className="dash-state-pill delivered fz-12">• {ord.status}</span>
                        </td>
                        <td className="py-3 text-end">
                          <div className="d-inline-flex align-items-center gap-2">
                            <Link
                              to="/dispatch/order-history"
                              className="fp-view-btn d-inline-flex align-items-center gap-1 px-2 py-1 text-decoration-none"
                            >
                              <LuFileText size={13} />
                              <span>Invoice</span>
                            </Link>
                            <Link
                              to="/dispatch/fuel-procurement"
                              className="dash-add-btn d-inline-flex align-items-center gap-1 px-2 py-1 text-decoration-none"
                            >
                              <LuRotateCcw size={13} />
                              <span>Reorder</span>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 pt-3 mt-2">
                <span className="dash-stat-sub">
                  Showing {filteredOrders.length} of 31 total recorded dispatches
                </span>
                <div className="d-inline-flex align-items-center gap-1">
                  <button type="button" className="fp-view-btn ">
                    Previous
                  </button>
                  <button type="button" className="dash-add-btn  border-0">
                    1
                  </button>
                  <button type="button" className="fp-view-btn ">
                    2
                  </button>
                  <button type="button" className="fp-view-btn ">
                    3
                  </button>
                  <button type="button" className="fp-view-btn ">
                    Next
                  </button>
                </div>
              </div>
            </div>
            )}
          </>
        )}


        <div className="row mt-3">
          {[
            { icon: <LuShieldCheck size={18} />, title: 'NABL Accredited', desc: 'Calibrated Electronic Metering' },
            { icon: <LuCircleCheck size={18} />, title: 'PESO Certified', desc: 'Industrial Safety Fleet Vessels' },
            { icon: <LuFileText size={18} />, title: 'Automated GST E-Invoicing', desc: 'Instant ITC Input Tax Credit Sync' },
            { icon: <LuHeadphones size={18} />, title: '24/7 Ops Command', desc: '+91 120 499 8200 (Emergency)' },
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

        {/* Order Breakdown Modal */}
        {showBreakdownModal && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}
            onClick={() => setShowBreakdownModal(false)}
          >
            <div
              className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"
              role="document"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                {/* Modal Header */}
                <div className="modal-header bg-light border-bottom px-4 py-3 justify-content-between">
                  <div>
                    <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                      <h5 className="dash-card-heading mb-0">Order Breakdown</h5>
                      <span className="dash-state-pill delivered fz-12">#ORD-1025</span>
                    </div>
                    <div className="dash-stat-sub fz-12">
                      Dispatched from Mathura Terminal · Volvo FM 380
                    </div>
                  </div>
                  <button
                    type="button"
                    className="fp-view-btn p-2 d-inline-flex align-items-center justify-content-center"
                    onClick={() => setShowBreakdownModal(false)}
                    aria-label="Close"
                  >
                    <LuX size={16} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="modal-body p-4 d-flex flex-column gap-4">
                  {/* Procured Products */}
                  <div>
                    <div className="dash-stat-label mb-2">PROCURED PRODUCTS</div>
                    <div className="ro-dest-box p-3 d-flex flex-column gap-3">
                      <div className="d-flex justify-content-between align-items-start gap-2 pb-3 border-bottom">
                        <div>
                          <div className="fw-semibold text-dark fz-13-5">High-Speed Diesel (HSD) - BS VI</div>
                          <div className="dash-stat-sub fz-12">Density: 832.4 kg/m³ @ 15°C · Flash Pt &gt; 38°C</div>
                        </div>
                        <div className="text-end flex-shrink-0">
                          <div className="fw-semibold text-dark fz-13-5">1,000 L</div>
                          <div className="dash-stat-sub fz-12">₹ 91.08 / L</div>
                        </div>
                      </div>
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <div>
                          <div className="fw-semibold text-dark fz-13-5">Bulk Commercial Diesel</div>
                          <div className="dash-stat-sub fz-12">Standard Cetane 51 rating · Commercial Yard Drop</div>
                        </div>
                        <div className="text-end flex-shrink-0">
                          <div className="fw-semibold text-dark fz-13-5">2,000 L</div>
                          <div className="dash-stat-sub fz-12">₹ 91.08 / L</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Invoice Financials */}
                  <div>
                    <div className="dash-stat-label mb-2">INVOICE FINANCIALS</div>
                    <div className="ro-dest-box p-3">
                      <div className="d-flex justify-content-between mb-2 fz-13">
                        <span className="dash-stat-sub">Fuel Net Base (3,000 Litres)</span>
                        <strong className="text-dark">₹ 2,73,240.00</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-2 fz-13">
                        <span className="dash-stat-sub">Integrated Logistics &amp; Pumping Charge</span>
                        <strong className="text-dark">₹ 1,500.00</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-3 fz-13">
                        <span className="dash-stat-sub">CGST (9%) + SGST (9%)</span>
                        <strong className="text-dark">₹ 28,535.60</strong>
                      </div>
                      <div className="d-flex justify-content-between align-items-center pt-2 border-top mb-2">
                        <strong className="text-dark">Gross Payable</strong>
                        <strong className="text-green fz-20">₹ 3,03,275.60</strong>
                      </div>
                      <div className="d-flex align-items-center gap-2 dash-stat-sub fz-12">
                        <LuCircleCheck size={14} className="text-green flex-shrink-0" />
                        <span>Prepaid via HDFC Corporate Banking (Ref: #HDFC-882190)</span>
                      </div>
                    </div>
                  </div>

                  {/* Quality & Calibration Batch */}
                  <div>
                    <div className="dash-stat-label mb-2">QUALITY &amp; CALIBRATION BATCH</div>
                    <div className="ro-dest-box p-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                      <div className="d-flex align-items-center gap-2">
                        <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                          <LuClipboardCheck size={17} />
                        </div>
                        <div>
                          <div className="fw-semibold text-dark fz-13">Quality Batch Certificate #Q-8821</div>
                          <div className="dash-stat-sub fz-12">Issued at Mathura Dispatch Terminal 06:30 AM</div>
                        </div>
                      </div>
                      <Link
                        to="/dispatch/order-history"
                        className="fp-view-btn px-3 py-1 text-decoration-none fz-12"
                      >
                        View PDF
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="modal-footer bg-light border-top px-4 py-3 d-flex justify-content-between gap-2">
                  <button
                    type="button"
                    className="fp-view-btn m-0 fz-14 py-3 flex-grow-1"
                    onClick={() => setShowBreakdownModal(false)}
                  >
                    Close Details
                  </button>
                  <Link
                    to="/dispatch/order-history"
                    className="dash-add-btn m-0 py-3 fz-14 d-inline-flex align-items-center justify-content-center gap-2  text-decoration-none flex-grow-1"
                  >
                    <LuDownload size={15} />
                    <span>Download Tax Invoice</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyOrder
