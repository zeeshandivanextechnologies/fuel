import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuBell,
  LuTruck,
  LuFileText,
  LuShieldCheck,
  LuCircleCheck,
  LuCheckCheck,
  LuSettings,
  LuFlaskConical,
  LuGauge,
  LuHeadphones,
} from 'react-icons/lu'

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    category: 'dispatch',
    title: 'Bowser #DL-1GC-4491 Out for Delivery',
    desc: 'Order #ORD-TORVIX-2024-1025 (3,000 L HSD) is 8.4 km from Noida Industrial Hub. ETA 10:45 AM.',
    time: '4 mins ago',
    unread: true,
    icon: LuTruck,
    link: '/dispatch/order-tracking',
    actionText: 'Track Live GPS',
  },
  {
    id: 2,
    category: 'billing',
    title: 'GST E-Invoice & IRN Generated',
    desc: 'Tax Invoice for #ORD-TORVIX-2024-0842 (₹ 2,24,050.00) has been synced to GSTR-2B.',
    time: '2 hours ago',
    unread: true,
    icon: LuFileText,
    link: '/dispatch/order-history',
    actionText: 'View Invoice',
  },
  {
    id: 3,
    category: 'system',
    title: 'Geofence Calibration Verified',
    desc: 'Noida Industrial Hub (Yard C-12) geofence radius (150m) passed automated telemetry check.',
    time: 'Yesterday, 06:15 PM',
    unread: false,
    icon: LuShieldCheck,
    link: '/dispatch/account-settings',
    actionText: 'Manage Yards',
  },
  {
    id: 4,
    category: 'dispatch',
    title: 'Terminal Loading Completed',
    desc: 'Batch #TOR-BS6-DEL-8921 (Density 832.1 kg/m³ @ 15°C) sealed at Mathura Dispatch Terminal.',
    time: '24 Oct 2024, 05:00 PM',
    unread: false,
    icon: LuCircleCheck,
    link: '/dispatch/my-orders',
    actionText: 'View Order',
  },
]

function Notification() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS)
  const [filter, setFilter] = useState('all')

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  const filtered = items.filter((n) => {
    if (filter === 'unread') return n.unread
    if (filter === 'all') return true
    return n.category === filter
  })

  const unreadCount = items.filter((n) => n.unread).length

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
              <span className="dash-dot-green"></span>
              <span>TELEMETRY &amp; DISPATCH ALERTS</span>
            </div>
            <h2 className="dash-section-title mb-1">Notifications</h2>
            <p className="dash-section-sub mb-0">
              Real-time bowser movement, GST e-invoicing, and yard geofence alerts.
            </p>
          </div>
          <div className="d-flex align-items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={markAllRead}
              className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2"
            >
              <LuCheckCheck size={15} />
              <span>Mark All Read</span>
            </button>
            <Link
              to="/dispatch/account-settings"
              className="dash-add-btn d-inline-flex align-items-center gap-2 px-3 py-2 text-decoration-none"
            >
              <LuSettings size={15} />
              <span>Alert Settings</span>
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="dash-card p-2 px-3 mb-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
            <div className="d-flex align-items-center flex-wrap gap-1 mo-tab-track">
              {[
                { key: 'all', label: `All (${items.length})` },
                { key: 'unread', label: `Unread (${unreadCount})` },
                { key: 'dispatch', label: 'Dispatch' },
                { key: 'billing', label: 'Billing & GST' },
                { key: 'system', label: 'System' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`mo-tab-btn ${filter === tab.key ? 'active' : ''}`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <span className="dash-stat-sub fz-12">
              Showing {filtered.length} alerts
            </span>
          </div>
        </div>

        {/* Notifications List */}
        <div className="dash-card mb-4">
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <div className="dash-stat-icon mx-auto mb-3 mo-empty-icon">
                <LuBell size={22} />
              </div>
              <h5 className="dash-card-heading mb-1">All Caught Up</h5>
              <p className="dash-stat-sub mb-0">No notifications match this filter.</p>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {filtered.map((n) => {
                const Icon = n.icon
                return (
                  <div
                    key={n.id}
                    className={`ro-dest-box p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 ${
                      n.unread ? 'as-yard-primary' : ''
                    }`}
                  >
                    <div className="d-flex align-items-start gap-3">
                      <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                        <Icon size={17} />
                      </div>
                      <div>
                        <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                          <h6 className="dash-card-heading mb-0">{n.title}</h6>
                          {n.unread && (
                            <span className="dash-state-pill delivered fz-12">• NEW</span>
                          )}
                        </div>
                        <p className="dash-stat-sub mb-1 fz-13">{n.desc}</p>
                        <span className="dash-stat-sub fz-11">{n.time}</span>
                      </div>
                    </div>
                    <Link
                      to={n.link}
                      className="fp-view-btn px-3 py-2 text-decoration-none flex-shrink-0 align-self-start align-self-md-center fz-12-5"
                    >
                      {n.actionText}
                    </Link>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Bottom 4 Features Strip */}
        <div className="row mt-4">
          {[
            { icon: <LuFlaskConical size={18} />, title: 'BS-VI Lab Certified', desc: 'Direct refinery batch testing' },
            { icon: <LuGauge size={18} />, title: 'Legal Metrology Flow Meters', desc: 'Tamper-proof digital encoders' },
            { icon: <LuShieldCheck size={18} />, title: 'PESO Certified Fleet', desc: 'Industrial safety compliance' },
            { icon: <LuHeadphones size={18} />, title: '24/7 Dedicated Ops Desk', desc: '+91 120 499 8200' },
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

export default Notification
