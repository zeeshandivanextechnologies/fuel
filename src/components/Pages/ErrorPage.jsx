import { Link } from 'react-router-dom'
import {
  LuTriangleAlert,
  LuArrowLeft,
  LuFuel,
  LuHeadphones,
  LuMapPin,
  LuClipboardList,
  LuChevronRight,
} from 'react-icons/lu'

function ErrorPage() {
  const quickLinks = [
    { label: 'Fuel Procurement', to: '/dispatch/fuel-procurement', icon: LuFuel },
    { label: 'Order Tracking', to: '/dispatch/order-tracking', icon: LuMapPin },
    { label: 'Order History', to: '/dispatch/order-history', icon: LuClipboardList },
  ]

  return (
    <div className="dash-home-wrapper min-vh-100 d-flex align-items-center justify-content-center py-4 py-md-5">
      <div className="container px-3">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-6">
            <div className="dash-card err-card-animate p-4 p-md-5 text-center">
              {/* Top Brand & Status */}
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 pb-3 mb-4 border-bottom-light">
                <Link to="/" className="d-inline-flex align-items-center text-decoration-none">
                  <img src="/logo_02.png" alt="TORVIX" style={{ height: '32px' }} />
                </Link>
                <div className="dash-pill-green d-inline-flex align-items-center gap-2">
                  <span className="dash-dot-green"></span>
                  <span>ERROR 404 · NOT FOUND</span>
                </div>
              </div>

              {/* Animated Icon & 404 Display */}
              <div className="dash-stat-icon err-icon-wrap mx-auto mb-3">
                <LuTriangleAlert size={30} />
              </div>

              <h1 className="dash-section-title err-code-text mb-2">
                404
              </h1>
              <h4 className="dash-card-heading mb-2" style={{ fontSize: '21px' }}>
                Dispatch Route Unavailable
              </h4>
              <p className="dash-section-sub mx-auto mb-4" style={{ maxWidth: '420px' }}>
                The terminal endpoint or page you are looking for does not exist or has been relocated.
              </p>

              {/* Primary Actions */}
              <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
                <Link
                  to="/"
                  className="btn-authorize px-4 py-2 d-inline-flex align-items-center gap-2 text-decoration-none"
                >
                  <LuArrowLeft size={16} />
                  <span>Back to Home</span>
                </Link>
                <Link
                  to="/dispatch"
                  className="fp-view-btn px-4 py-2 d-inline-flex align-items-center gap-2 text-decoration-none"
                >
                  <LuFuel size={16} />
                  <span>Go to Dispatch</span>
                </Link>
              </div>

              {/* Quick Routes */}
              <div className="ro-dest-box text-start p-3 mb-4">
                <div className="dash-stat-sub mb-2" style={{ fontSize: '12px', fontWeight: 600 }}>
                  QUICK NAVIGATION
                </div>
                <div className="d-flex flex-column gap-2">
                  {quickLinks.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="err-quick-link d-flex align-items-center justify-content-between text-decoration-none p-2 rounded-3"
                      >
                        <span className="d-inline-flex align-items-center gap-2 text-dark fw-medium" style={{ fontSize: '13.5px' }}>
                          <Icon size={15} className="text-green" />
                          {item.label}
                        </span>
                        <LuChevronRight size={15} className="text-muted" />
                      </Link>
                    )
                  })}
                </div>
              </div>

              {/* Support Footer */}
              <div className="ro-hub-pill d-inline-flex align-items-center gap-2 px-3 py-2">
                <LuHeadphones size={15} className="text-green" />
                <span className="dash-stat-sub">
                  24/7 Operations Desk: <strong className="text-dark">+91 120 499 8200</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage
