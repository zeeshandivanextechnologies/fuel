import { LuFuel } from 'react-icons/lu'

function LoaderPage({
  title = 'Initializing Dispatch Terminal',
  subtitle = 'Syncing live bowser telemetry, fuel grades, and route schedules...',
}) {
  return (
    <div className="dash-home-wrapper min-vh-100 d-flex align-items-center justify-content-center py-4">
      <div className="container px-3">
        <div className="row justify-content-center">
          <div className=" col-sm-10 col-md-7 col-lg-5">
            <div className="dash-card err-card-animate d-flex flex-column align-items-center justify-content-center">
              <div className="mb-3">
                <img src="/logo_02.png" alt="TORVIX" style={{ height: '34px' }} />
              </div>

              {/* Dual-layer Spinner */}
              <div className="position-relative d-inline-flex align-items-center justify-content-center mb-3">
                <div className="ldr-ring-outer"></div>
                <div className="ldr-ring-inner position-absolute d-flex align-items-center justify-content-center">
                  <LuFuel size={24} />
                </div>
              </div>

              <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-3">
                <span className="dash-dot-green"></span>
                <span>TORVIX LIVE TELEMETRY</span>
              </div>

              <h4 className="dash-card-heading mb-2" style={{ fontSize: '20px' }}>
                {title}
              </h4>
              <p className="dash-section-sub mx-auto mb-3" style={{ maxWidth: '340px' }}>
                {subtitle}
              </p>

              {/* Animated Progress Bar */}
              <div className="ldr-progress-track mx-auto mb-2" style={{ maxWidth: '280px' }}>
                <div className="ldr-progress-bar"></div>
              </div>
              <span className="dash-stat-sub" style={{ fontSize: '12px' }}>
                Establishing encrypted session...
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoaderPage
