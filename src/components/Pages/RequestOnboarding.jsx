import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuBuilding2,
  LuTruck,
  LuUser,
  LuArrowRight,
  LuCircleCheck,
  LuShieldCheck,
  LuHeadphones,
  LuFlaskConical,
  LuGauge,
} from 'react-icons/lu'

function RequestOnboarding() {
  const [submitted, setSubmitted] = useState(false)
  const [notes, setNotes] = useState('')
  const [selectedFuels, setSelectedFuels] = useState(['High-Speed Diesel (BS-VI)'])
  const [agreed, setAgreed] = useState(false)

  const fuelOptions = [
    'High-Speed Diesel (BS-VI)',
    'Bulk Diesel Supply',
    'Industrial Fuel Supply',
    'Fleet Fuel Supply',
  ]

  const toggleFuel = (fuel) => {
    setSelectedFuels((prev) =>
      prev.includes(fuel) ? prev.filter((item) => item !== fuel) : [...prev, fuel]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-8">
            {/* Page Header */}
            <div className="mb-4">
              <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                <span className="dash-dot-green"></span>
                <span>ENTERPRISE ONBOARDING</span>
              </div>
              <h2 className="dash-section-title mb-1">Request Onboarding</h2>
              <p className="dash-section-sub mb-0">
                Tell us about your business and primary yard. Our team verifies your GST details, sets up geofencing and a fuel credit limit, and enables your first dispatch.
              </p>
            </div>

            {submitted ? (
              <div className="dash-card p-4 p-md-5 text-center">
                <div className="dash-stat-icon mx-auto mb-3 mo-empty-icon">
                  <LuCircleCheck size={26} />
                </div>
                <h4 className="dash-card-heading mb-2">Onboarding Request Submitted</h4>
                <p className="dash-stat-sub mx-auto mb-4 mo-empty-sub">
                  Our compliance &amp; telemetry team is verifying your GSTIN and yard coordinates. You will receive your portal credentials shortly.
                </p>
                <div className="d-flex justify-content-center flex-wrap gap-2">
                  <Link to="/login" className="dash-add-btn px-4 py-2 text-decoration-none">
                    Go to Sign In
                  </Link>
                  <button
                    type="button"
                    className="fp-view-btn px-4 py-2"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
                {/* 1. Company details */}
                <div className="dash-card">
                  <div className="d-flex align-items-start gap-2 pb-3 mb-3 border-bottom-light">
                    <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                      <LuBuilding2 size={17} />
                    </div>
                    <div>
                      <h5 className="dash-card-heading mb-1">Company details</h5>
                      <p className="dash-stat-sub mb-0">As registered with MCA and GST</p>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label dash-stat-label">
                        Company legal name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="e.g. Malhotra Heavy Infra & Fleet Operations Pvt. Ltd."
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        GSTIN <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="09AAACM4821P1ZT"
                        maxLength={15}
                        required
                      />
                      <div className="dash-stat-sub mt-1 fz-11">
                        15-character GST identification number
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        Industry <span className="text-danger">*</span>
                      </label>
                      <select className="form-select dash-select" defaultValue="" required>
                        <option value="" disabled>
                          Select industry
                        </option>
                        <option>Infrastructure &amp; Construction</option>
                        <option>Logistics &amp; Commercial Fleet</option>
                        <option>Mining &amp; Heavy Machinery</option>
                        <option>Manufacturing &amp; DG Power Backup</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        Expected monthly fuel volume <span className="text-danger">*</span>
                      </label>
                      <select className="form-select dash-select" defaultValue="" required>
                        <option value="" disabled>
                          Select volume band
                        </option>
                        <option>1,000 – 5,000 Litres / month</option>
                        <option>5,000 – 20,000 Litres / month</option>
                        <option>20,000 – 50,000 Litres / month</option>
                        <option>50,000+ Litres / month (Enterprise)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Primary delivery site */}
                <div className="dash-card">
                  <div className="d-flex align-items-start gap-2 pb-3 mb-3 border-bottom-light">
                    <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                      <LuTruck size={17} />
                    </div>
                    <div>
                      <h5 className="dash-card-heading mb-1">Primary delivery site</h5>
                      <p className="dash-stat-sub mb-0">We geo-fence this yard for bowser dispatch</p>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        PIN code <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="201301"
                        maxLength={6}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6 d-none d-md-block"></div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        City <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="Noida"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        State <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="Uttar Pradesh"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label dash-stat-label">
                        Fuels needed <span className="text-danger">*</span>
                      </label>
                      <div className="row g-2">
                        {fuelOptions.map((fuel) => (
                          <div key={fuel} className="col-12 col-md-6">
                            <div className="ro-dest-box p-2 px-3">
                              <label className="remember-check d-flex align-items-center gap-2 cursor-pointer mb-0">
                                <input
                                  type="checkbox"
                                  checked={selectedFuels.includes(fuel)}
                                  onChange={() => toggleFuel(fuel)}
                                  className="remember-checkbox"
                                />
                                <span className="fw-medium text-dark fz-13">{fuel}</span>
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Authorised contact */}
                <div className="dash-card">
                  <div className="d-flex align-items-start gap-2 pb-3 mb-3 border-bottom-light">
                    <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                      <LuUser size={17} />
                    </div>
                    <div>
                      <h5 className="dash-card-heading mb-1">Authorised contact</h5>
                      <p className="dash-stat-sub mb-0">Receives dispatch alerts and onboarding updates</p>
                    </div>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        Contact name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="Vikram Malhotra"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        Work email <span className="text-danger">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-control dash-select"
                        placeholder="name@company.com"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label dash-stat-label">
                        Mobile number <span className="text-danger">*</span>
                      </label>
                      <input
                        type="tel"
                        className="form-control dash-select"
                        placeholder="98110 24890"
                        required
                      />
                      <div className="dash-stat-sub mt-1 fz-11">10-digit Indian mobile</div>
                    </div>
                    <div className="col-12">
                      <div className="d-flex justify-content-between align-items-center">
                        <label className="form-label dash-stat-label mb-1">Notes (optional)</label>
                        <span className="dash-stat-sub fz-11">Optional</span>
                      </div>
                      <textarea
                        rows="3"
                        maxLength={300}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="form-control dash-select"
                        placeholder="Site access rules, tank capacity, preferred slots..."
                      ></textarea>
                      <div className="dash-stat-sub mt-1 fz-11">{notes.length}/300</div>
                    </div>
                  </div>

                  <label className="remember-check d-flex align-items-start gap-2 cursor-pointer mb-0">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="remember-checkbox mt-1"
                      required
                    />
                    <span className="dash-stat-sub fz-12-5">
                      I confirm the details are accurate and agree to TORVIX{' '}
                      <Link to="/terms-and-conditions" className="text-green fw-semibold">
                        Terms of Procurement
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy-policy" className="text-green fw-semibold">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                </div>

                {/* Bottom Bar */}
                <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                  <span className="dash-stat-sub fz-13">
                    Already onboarded?{' '}
                    <Link to="/login" className="text-green fw-semibold text-decoration-none">
                      Sign in
                    </Link>
                  </span>
                  <button
                    type="submit"
                    className="dash-add-btn fz-14 py-3 d-inline-flex align-items-center justify-content-center gap-2 border-0"
                  >
                    <span>Submit onboarding request</span>
                    <LuArrowRight size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: TORVIX Enterprise Onboarding Info */}
          <div className="col-12 col-lg-4 d-flex flex-column gap-4">
            <div className="dash-card">
              <div className="d-flex align-items-start gap-2 pb-3 mb-3 border-bottom-light">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuShieldCheck size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Enterprise Verification</h5>
                  <p className="dash-stat-sub mb-0">Fast-track 24-hour yard activation</p>
                </div>
              </div>

              <div className="d-flex flex-column gap-3">
                <div className="ro-dest-box p-3">
                  <div className="fw-semibold text-dark fz-13 mb-1">1. Instant GSTIN &amp; MCA Check</div>
                  <div className="dash-stat-sub fz-12">Automated B2B e-invoicing &amp; ITC credit sync.</div>
                </div>
                <div className="ro-dest-box p-3">
                  <div className="fw-semibold text-dark fz-13 mb-1">2. Yard Geofence Calibration</div>
                  <div className="dash-stat-sub fz-12">GPS-locked bowser drop zones &amp; manifold check.</div>
                </div>
                <div className="ro-dest-box p-3">
                  <div className="fw-semibold text-dark fz-13 mb-1">3. Enterprise Credit Line</div>
                  <div className="dash-stat-sub fz-12">Net-15 / Net-30 terms &amp; priority slot allocation.</div>
                </div>
              </div>
            </div>

            <div className="dash-card">
              <div className="d-flex align-items-start gap-2">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuHeadphones size={17} />
                </div>
                <div>
                  <h6 className="dash-card-heading mb-1">Onboarding Desk</h6>
                  <p className="dash-stat-sub mb-2 fz-12">
                    Need help with multi-yard onboarding or bulk contracts?
                  </p>
                  <div className="text-green fw-bold fz-13">+91 120 499 8200 (Ext 2)</div>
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
            { icon: <LuShieldCheck size={18} />, title: 'PESO Certified Fleet', desc: 'Industrial safety compliance' },
            { icon: <LuTruck size={18} />, title: 'Priority Bowser Dispatch', desc: 'Live GPS telemetry tracking' },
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

export default RequestOnboarding
