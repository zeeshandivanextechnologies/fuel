import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuCheck, LuShieldCheck, LuMapPin, LuCircleCheck, LuFuel, LuScale, LuCpu, LuShield } from 'react-icons/lu'
import { FaArrowRight } from 'react-icons/fa'

function Solutions() {
  return (
      <section id="solutions" className="solutions-section">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-8">
              <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-3">
                <span className="pill-dot"></span>
                <span>WHAT WE OFFER</span>
              </div>
              <h2 className="solutions-main-title mb-3">
                Fuel solutions built around your <span className='d-lg-block d-sm-inline'>business.</span>
              </h2>
              <p className="solutions-main-subtitle mb-0">
                From individual fuel orders to large-scale fleet requirements, discover a <span className='d-lg-block d-sm-inline'>smarter way to source and manage fuel with precision telemetry.</span>
              </p>
            </div>
            <div className="col-12 col-lg-4 text-lg-end">
              <a href="javascript:void(0)" className="view-all-link d-inline-flex align-items-center gap-1">
                <span>View all solutions</span>
                <LuArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Featured Showcase Card (Split 2-Column Box) */}
          <div className="featured-solution-box">
            <div className="row align-items-stretch">
              {/* Left Column: Image with Overlays */}
              <div className="col-lg-7">
                <div className="solution-img-wrapper position-relative h-100">
                  <img
                    src="/offer_01.png"
                    alt="Business Fuel Delivery"
                    className="solution-featured-img w-100 h-100"
                  />
                  {/* Top-Left Telemetry Badge */}
                  <div className="solution-overlay-badge d-inline-flex align-items-center gap-2 position-absolute">
                    <span className="badge-dot"></span>
                    <span>DISPATCH READY • LIVE TELEMETRY</span>
                  </div>

                  {/* Bottom-Left Flow Accuracy Card */}
                  <div className="flow-accuracy-card d-flex align-items-center gap-3 position-absolute">
                    <div className="flow-icon-box d-flex align-items-center justify-content-center">
                      <span className="flow-icon-meter"><LuFuel /></span>
                    </div>
                    <div>
                      <div className="flow-tag">FLOW ACCURACY</div>
                      <div className="flow-val">&plusmn;0.1%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Content & Benefits */}
              <div className="col-lg-5 d-flex flex-column justify-content-center p-4 p-md-5 bg-white">
                <div className="solution-category-pill d-inline-flex align-items-center gap-2 mb-3 align-self-start">
                  <span className="pill-dot"></span>
                  <span>BUSINESS FUEL DELIVERY</span>
                </div>

                <h3 className="featured-solution-heading">
                  Fuel at your doorstep.
                  <span className='d-lg-block d-sm-inline'>Operations without </span> interruption.
                </h3>

                <p className="featured-solution-desc">
                  Get high-quality diesel delivered directly to your business location, eliminating unnecessary fuel station trips and reducing operational downtime with zero volumetric drift.
                </p>

                {/* Checklist of features */}
                <div className="solution-features-list d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">Flexible delivery scheduling</h6>
                      <p className="feat-subtext mb-0">Custom delivery windows tailored to operational shifts and site availability.</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">Transparent quantity measurement</h6>
                      <p className="feat-subtext mb-0">Certified digital flow meters with direct printout & zero volumetric loss.</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">GPS-tracked vehicles</h6>
                      <p className="feat-subtext mb-0">Live telematics and real-time transit visibility with geofenced arrival notifications.</p>
                    </div>
                  </div>
                </div>

                <a href="javascript:void(0)" className="thm-btn d-inline-flex align-items-center justify-content-center gap-2 align-self-start">
                  Discover Business Delivery <LuArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Solutions Cards Row (Bootstrap Grid) */}
          <div className="row">
            {/* Card 1: On-Demand Delivery */}
            <div className="col-12 col-md-6 col-lg-4 mb-lg-0 mb-3">
              <div className="solution-card d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_01.png" alt="On-Demand Delivery" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">01</span>
                </div>
                <h4 className="solution-card-title mb-2">On-Demand Delivery</h4>
                <p className="solution-card-desc mb-0">
                  Order high-grade diesel whenever your operations need it. Rapid response refuels for emergency generators and isolated field units.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore on-demand</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Fleet Fuel Management */}
            <div className="col-md-6 col-lg-4 mb-lg-0 mb-3" >
              <div className="solution-card h-100 p-3 p-xl-4 d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_02.png" alt="Fleet Fuel Management" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">02</span>
                </div>
                <h4 className="solution-card-title mb-2">Fleet Fuel Management</h4>
                <p className="solution-card-desc mb-0">
                  Manage fuel supply for multiple commercial vehicles across regional hubs with unified reporting, automated replenishment, and consumption telemetry.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore fleet services</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Industrial Fuel Supply */}
            <div className="col-md-6 col-lg-4 mb-lg-0 mb-3">
              <div className="solution-card  d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_03.png" alt="Industrial Fuel Supply" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">03</span>
                </div>
                <h4 className="solution-card-title mb-2">Industrial Fuel Supply</h4>
                <p className="solution-card-desc mb-0">
                  Reliable bulk fuel procurement for energy-intensive industrial operations, manufacturing sites, and continuous primary power plants.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore industrial supply</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Help Banner */}
          <div className="solution-help-banner d-flex flex-column flex-md-row align-items-md-center justify-content-between  gap-3">
            <div>
              <h5 className="help-banner-title mb-0">Not sure which solution fits your business?</h5>
              <p className="help-banner-sub mb-0">Let's find the right fuel delivery approach for your operational schedule and fleet density.</p>
            </div>
            <a href="javascript:void(0)" className="thm-btn d-inline-flex align-items-center justify-content-center gap-2">
            Speak With Our Team <LuArrowUpRight size={16} />
              
            </a>
          </div>
        </div>
      </section>


  )
}

export default Solutions
