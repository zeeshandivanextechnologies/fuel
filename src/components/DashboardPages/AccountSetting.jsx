import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuUser,
  LuBuilding2,
  LuMapPin,
  LuFileText,
  LuShieldCheck,
  LuBell,
  LuLogOut,
  LuHeadphones,
  LuCamera,
  LuCircleCheck,
  LuCheck,
  LuCirclePlus,
  LuDownload,
  LuKeyRound,
  LuMonitor,
  LuSmartphone,
  LuFlaskConical,
  LuGauge,
  LuMail,
  LuTruck,
  LuUserCheck,
  LuLock,
  LuRadio,
} from 'react-icons/lu'
import { RiVerifiedBadgeLine } from 'react-icons/ri'

function AccountSetting() {
  const [activeTab, setActiveTab] = useState('profile')
  const [useRegisteredBilling, setUseRegisteredBilling] = useState(true)

  const sidebarNav = [
    { key: 'profile', label: 'Personal Profile', icon: LuUser },
    { key: 'company', label: 'Company Details', icon: LuBuilding2 },
    { key: 'addresses', label: 'Saved Addresses', icon: LuMapPin, badge: '4 Yards' },
    { key: 'billing', label: 'Billing & Tax Info', icon: LuFileText, check: true },
    { key: 'security', label: 'Security & Password', icon: LuShieldCheck },
    { key: 'notifications', label: 'Notification Setup', icon: LuBell },
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        <nav aria-label="breadcrumb" className="">
          <ol className="breadcrumb ro-breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/dispatch">Account</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Settings &amp; Profile
            </li>
          </ol>
        </nav>


        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
          <div>
            <h2 className="dash-section-title mb-1">Account Settings</h2>
            <p className="dash-section-sub mb-0">
              Manage your personal authentication credentials, enterprise tax entities, verified geo-fenced industrial drop yards, and automated telemetry alerts.
            </p>
          </div>
          <div className="d-flex align-items-center flex-wrap gap-2">
            <button type="button" className="fp-view-btn">
              Discard Changes
            </button>
            <button type="button" className="dash-add-btn d-inline-flex align-items-center gap-2 ">
              <LuCircleCheck size={15} />
              <span>Save All Changes</span>
            </button>
          </div>
        </div>


        <div className="row  align-items-start">
          <div className="col-lg-3 d-flex flex-column gap-4">
            <div className="dash-card p-3">
              <div className="text-center mb-3">
                <div
                  className="profile-avatar mx-auto mb-2 d-flex align-items-center justify-content-center fw-bold text-white"
                >
                  <span className='vm-name'>VM</span>
                </div>
                <h6 className="fp-loc-val fz-16 fw-700 mb-1">Vikram Malhotra</h6>
                <h5 className="fp-loc-val fz-16 fw-700 clr mb-2">
                  FLEET OPERATIONS DIRECTOR
                </h5>
                <h4 className="dash-user-role fz-16 mb-3">
                  Malhotra Heavy Infra &amp; Fleet Operations Pvt. Ltd.
                </h4>
                <span className="dash-pill-greens">
                  • Tier-1 Enterprise Fleet
                </span>
              </div>


              <div className="d-flex flex-column gap-1 dashboard-footer">
                {sidebarNav.map((item) => {
                  const Icon = item.icon
                  const isActive = activeTab === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`as-nav-btn ${isActive ? 'active' : ''}`}
                    >
                      <span className="d-inline-flex align-items-center gap-2">
                        <Icon size={15} className={isActive ? 'text-green' : ''} />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && <span className="fp-count-pill">{item.badge}</span>}
                      {item.check && <LuCircleCheck size={14} className="text-green" />}
                    </button>
                  )
                })}
              </div>

              <Link
                to="/login"
                className="d-flex align-items-center justify-content-between text-decoration-none text-danger px-2 py-1"
              >
                <span className="d-inline-flex align-items-center gap-2">
                  <LuLogOut size={15} />
                  <span>Sign Out of Account</span>
                </span>
                <span>END SESSION</span>
              </Link>
            </div>


            <div className="dash-card p-3">
              <div className="d-flex align-items-start gap-2">
                <LuHeadphones size={18} className="clr flex-shrink-0" />
                <div>
                  <h6 className="fp-loc-val fz-16 fw-700  mb-1">
                    Dedicated Enterprise Desk
                  </h6>
                  <p className="dash-user-role mb-1">
                    Priority dispatch support line for Noida &amp; NCR terminals.
                  </p>
                  <h5 className="fp-loc-val fz-16 fw-700 clr mb-0">
                    +91 120 499 8200 (Ext 4)
                  </h5>
                </div>
              </div>
            </div>
          </div>


          <div className="col-lg-9 ">
            {activeTab === 'profile' && (
            <div className="dash-card mb-3">
              <div className="account-profile-cards d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 pb-3 mb-3 ">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="profile-avatar-card d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                  >
                    <span className='vm-name'>VM</span>
                  </div>
                  <div>
                    <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                      <h5 className="dash-card-heading mb-0">Vikram Malhotra</h5>
                      <span className="dash-state-pill premium fz-12"> <RiVerifiedBadgeLine size={14} /> Verified Fleet Signatory</span>
                    </div>
                    <div className="fuel-para">
                      Procurement &amp; Heavy Fleet Operations Director
                    </div>
                    <ul className="list-unstyled d-flex flex-wrap align-items-center gap-3 mb-0 mt-1 dash-stat-sub">
                      <li className="d-inline-flex align-items-center gap-1">
                        <LuMail size={13} className="clr" />
                        <span className='cp-pci-kicker fz-12 fw-600'>vikram.malhotra@malhotrainfra.com</span>
                      </li>
                      <li className="d-inline-flex align-items-center gap-1">
                        <LuSmartphone size={13} className="clr" />
                        <span className='cp-pci-kicker fz-12 fw-600'>+91 98102 34567</span>
                      </li>
                      <li className='cp-pci-kicker fz-12 fw-600' >Member since March 2023</li>
                    </ul>
                  </div>
                </div>
                <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2 align-self-start align-self-sm-center">
                  <LuCamera size={14} />
                  <span>Update Photo</span>
                </button>
              </div>

              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <h6 className="dash-card-heading mb-0">
                  Personal Information
                </h6>
                <span className="dash-stat-sub">
                  AUTHORIZED OFFICER ID: <strong className="text-dark">TOR-DIR-4491</strong>
                </span>
              </div>

              <div className="row mb-3">
                <div className="col-md-6 mb-3">
                  <label className="form-label dash-stat-label">First Name</label>
                  <input type="text" className="form-control dash-select" defaultValue="Vikram" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label dash-stat-label">Last Name</label>
                  <input type="text" className="form-control dash-select" defaultValue="Malhotra" />
                </div>
                <div className="col-md-6 mb-3">
                  <div className="d-flex justify-content-between">
                    <label className="form-label dash-stat-label">Official Enterprise Email</label>
                    <span className="clr fz-12">✓ Verified</span>
                  </div>
                  <input
                    type="email"
                    className="form-control dash-select"
                    defaultValue="vikram.malhotra@malhotrainfra.com"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <div className="d-flex justify-content-between">
                    <label className="form-label dash-stat-label">Primary Dispatch Mobile</label>
                    <span className="clr fz-12">OTP Linked</span>
                  </div>
                  <input type="text" className="form-control dash-select" defaultValue="+91 98102 34567" />
                </div>
                <div className=" col-md-6 mb-3">
                  <label className="form-label dash-stat-label">Operations Secondary Contact</label>
                  <input type="text" className="form-control dash-select" defaultValue="+91 98110 24890" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label dash-stat-label">Designation / Executive Authority</label>
                  <input
                    type="text"
                    className="form-control dash-select"
                    defaultValue="Director — Fleet & Fuel Procurement"
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="fp-view-btn px-3 py-2">
                  Reset
                </button>
                <button type="button" className="dash-add-btn px-3 py-2 border-0">
                  Save Profile
                </button>
              </div>
            </div>
            )}

            {activeTab === 'company' && (

      
            <div className="dash-card mb-3">
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
                <div className="d-flex align-items-start gap-2">
                  <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                    <LuBuilding2 size={17} />
                  </div>
                  <div>
                    <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                      <h5 className="dash-card-heading mb-0">Company Details &amp; Business Credentials</h5>
                      <span className="fp-count-pill">PESO &amp; GST Reconciled</span>
                    </div>
                    <p className="dash-stat-sub mb-0">
                      Corporate entity parameters for bulk automated procurement and statutory e-invoicing.
                    </p>
                  </div>
                </div>
                <button type="button" className="fp-view-btn px-3 py-2 align-self-start align-self-sm-center">
                  Request Certificate Audit
                </button>
              </div>

              <div className="ro-dest-box p-3 mb-3">
                <div className="d-flex align-items-start gap-2">
                  <LuCircleCheck size={16} className="text-green mt-1 flex-shrink-0" />
                  <div className="dash-stat-sub">
                    <strong className="text-dark">Automated GSTN &amp; PESO Reconciliation:</strong> All bulk fuel drops generate automated GSTR-1 e-invoices with matching IRN hashes and PESO certified calibration slips transmitted instantly to your accounts desk.
                  </div>
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-12 col-md-4">
                  <div className="ro-dest-box p-3 text-center h-100 d-flex flex-column align-items-center justify-content-center">
                    <div className="dash-stat-label mb-2">CORPORATE MARK</div>
                    <div
                      className="corporate-avatar d-flex align-items-center justify-content-center fw-bold text-white mb-2"
                    >
                    <span className='vm-name'>  MHI</span>
                    </div>
                    <h6 className="fp-loc-val fz-16 fw-700  mb-1">
                      Malhotra Heavy Infra
                    </h6>
                    <p className="dash-user-role fz-14">
                      Vector SVG / High-Res PNG
                    </p>
                    <button type="button" className="fp-view-btn px-3">
                      Change Brand Mark
                    </button>
                  </div>
                </div>

                <div className="col-md-8">
                  <div className="row">
                    <div className="col-12 mb-3">
                      <label className="form-label dash-stat-label">Registered Business Entity Name</label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        defaultValue="Malhotra Heavy Infra & Fleet Operations Pvt. Ltd."
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <label className="form-label dash-stat-label">Business Constitution</label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        defaultValue="Private Limited Company (CIN Sync)"
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <label className="form-label dash-stat-label">Verified GSTIN</label>
                      <input type="text" className="form-control dash-select" defaultValue="07AAACM4821P1ZT" />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <label className="form-label dash-stat-label">Corporate Accounts Email</label>
                      <input
                        type="email"
                        className="form-control dash-select"
                        defaultValue="accounts@malhotrainfra.com"
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <label className="form-label dash-stat-label">PESO Storage / Dispensation Lic.</label>
                      <input type="text" className="form-control dash-select" defaultValue="PESO-DL-2023-9912" />
                    </div>

                    <div className="col-sm-6 mb-3">
                  <label className="form-label dash-stat-label">Registered Corporate Office Address</label>
                  <input
                    type="text"
                    className="form-control dash-select"
                    defaultValue="Plot 42, Sector 18, Cyber City Phase 2, Gurugram, Haryana — 122002"
                  />
                </div>

                    <div className="col-sm-6 mb-3">
                  <label className="form-label dash-stat-label">Industry Vertical & Fuel Use Classification</label>
                  <input
                    type="text"
                    className="form-control dash-select"
                    defaultValue="Plot 42, Sector 18, Cyber City Phase 2, Gurugram, Haryana — 122002"
                  />
                </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end flex-wrap gap-2">
                <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-2 px-3">
                  <LuDownload size={14} />
                  <span>Download KYC Certificate</span>
                </button>
                <button type="button" className="dash-add-btn px-3">
                  Save Company Credentials
                </button>
              </div>
            </div>
            )}

            {activeTab === 'addresses' && (

        
            <div className="dash-card mb-3">
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2  mb-3 ">
                <div>
                  <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                    <h5 className="dash-card-heading mb-0">Saved Delivery Addresses</h5>
                    <span className="dash-state-pill delivered fz-12">4 Active Yards</span>
                  </div>
                  <p className="dash-stat-sub mb-0">
                    Geofenced dispatch nodes verified for automated tanker delivery and flow meter coupling.
                  </p>
                </div>
                <button type="button" className="dash-add-btn d-inline-flex align-items-center gap-2 px-3 py-2 border-0 align-self-start align-self-sm-center">
                  <LuCirclePlus size={15} />
                  <span>Add New Yard</span>
                </button>
              </div>

              <div className="row ">
                <div className=" col-md-6 mb-3">
                  <div className="ro-dest-box  h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="tier-badge fz-16 fw-700 py-2"> Primary Depot · Default</span>
                        <span className="fp-price-unit">YARD ID: YRD-NOI-01</span>
                      </div>
                      <h6 className="fp-loc-val fz-16 mb-0">Noida Industrial Hub (Depot 1)</h6>
                      <p className="fuel-para fz-14 mb-2">
                        Yard C-12, Sector 62 Industrial Corridor, Noida, Gautam Buddha Nagar, Uttar Pradesh — 201301
                      </p>

                      <div className="fence-cards mb-3 d-flex align-items-center justify-content-between gap-2">
                        <div className="d-flex align-items-center gap-2">
                          <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                            <LuRadio size={16} />
                          </div>
                          <div>
                            <h6 className="info-card-title fz-16 mb-1">Geofence Calibrated</h6>
                            <div className="dash-user-role">28.6280° N, 77.3649° E (150m Rad)</div>
                          </div>
                        </div>
                        <LuCircleCheck size={17} className="clr flex-shrink-0" />
                      </div>

                      <div className="d-flex flex-column gap-1 mb-2 dash-stat-sub fz-12">
                        <div className="d-flex align-items-center gap-2">
                          <LuTruck size={16} className="flex-shrink-0" />
                          <span className='dash-fuel-desc'>12-Wheeler Tanker Compatible • Camlock 2&quot; Coupling</span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <LuUserCheck size={16} className="flex-shrink-0" />
                          <span className='dash-fuel-desc'>Yard Officer: <strong className="text-dark">Rajesh Kumar</strong> (+91 98110 24890)</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <Link to="" className="forgot-link fz-16 fw-700">
                        <LuLock size={13} /> Active Default
                      </Link>
                      <div className="d-flex gap-2">
                        <button type="button" className="fp-view-btn fz-14">Manage Tanks</button>
                        <button type="button" className="fp-view-btn  fz-14">Edit</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <div className="ro-dest-box  h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fp-count-pill">Fleet Operations Depot</span>
                        <span className="fp-price-unit">YARD ID: YRD-GUR-08</span>
                      </div>
                      <h6 className="fp-loc-val fz-16 mb-0">Manesar Heavy Engineering Depot</h6>
                      <p className="fuel-para fz-14 mb-2">
                        Sector 8, IMT Manesar, Gurugram, Haryana — 122051 (Near Rapid Logistics Hub)
                      </p>

                      <div className="fence-cards mb-3 d-flex align-items-center justify-content-between gap-2">
                        <div className="d-flex align-items-center gap-2">
                          <div className="dash-stat-icon mo-trust-icon flex-shrink-0">
                            <LuRadio size={16} />
                          </div>
                          <div>
                            <div className="fw-semibold text-dark fz-13">Geofence Calibrated</div>
                            <div className="dash-stat-sub fz-11">28.3512° N, 76.9381° E (200m Rad)</div>
                          </div>
                        </div>
                        <LuCircleCheck size={17} className="clr flex-shrink-0" />
                      </div>

                      <div className="d-flex flex-column gap-1 mb-3 dash-stat-sub fz-12">
                        <div className="d-flex align-items-center gap-2">
                          <LuTruck size={16} className="flex-shrink-0" />
                          <span className='dash-fuel-desc'>16-Wheeler Multi-Axle Compatible • Gate 3 Weighbridge</span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <LuUserCheck size={16} className="flex-shrink-0" />
                          <span className='dash-fuel-desc'>Yard Officer: <strong className="text-dark">Harpreet Singh</strong> (+91 88765 43210)</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <button type="button" className="dash-nav-link ">
                        Set as Default
                      </button>
                      <div className="d-flex gap-2">
                        <button type="button" className="fp-view-btn  fz-14">Manage Tanks</button>
                        <button type="button" className="fp-view-btn  fz-14">Edit</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )}

            {activeTab === 'billing' && (

      
            <div className="dash-card mb-3">
              <div className="d-flex align-items-start gap-2 mb-3">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuFileText size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Billing &amp; Invoicing Preferences</h5>
                  <p className="dash-stat-sub mb-0">
                    Automated GST Input Tax Credit (ITC) routing and corporate payment documentation.
                  </p>
                </div>
              </div>

              <div className="ro-dest-box p-3 mb-3">
                <label className="remember-check d-flex gap-2 cursor-pointer mb-0">
                  <input
                    type="checkbox"
                    checked={useRegisteredBilling}
                    onChange={(e) => setUseRegisteredBilling(e.target.checked)}
                    className="remember-checkbox mt-1"
                  />
                  <span>
                    <strong className="d-block remember-title">
                      Use registered corporate office address as primary billing address for GST e-invoices
                    </strong>
                    <small className="remember-sub">
                      Invoices will automatically bear GSTIN 07AAACM4821P1ZT with State Code 07 (Haryana) for 100% compliant B2B ITC reconciliation.
                    </small>
                  </span>
                </label>
              </div>

              <div className="row align-items-center">
                <div className="col-md-6">
                  <div className="ro-dest-box p-3">
                    <div className="dash-stat-label mb-1">VERIFIED BILLING ENTITY</div>
                    <div className="fw-semibold text-dark">
                      Malhotra Heavy Infra &amp; Fleet Operations Pvt. Ltd.
                    </div>
                    <div className="dash-stat-sub">
                      GSTIN: 07AAACM4821P1ZT · Direct GSTR-2B API automation enabled
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label dash-stat-label">Direct Billing / Accounts Email</label>
                  <input
                    type="email"
                    className="form-control dash-select"
                    defaultValue="invoices@malhotrainfra.com"
                  />
                </div>
              </div>
            </div>
            )}

            {activeTab === 'security' && (

        
            <div className="dash-card mb-3">
              <div className="d-flex align-items-start gap-2 mb-3">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuShieldCheck size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Security &amp; Access Control</h5>
                  <p className="dash-stat-sub mb-0">
                    Manage master authentication, active terminal sessions, and enterprise 2FA keys.
                  </p>
                </div>
              </div>

              <div className="ro-dest-box p-3 mb-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2">
                  <div className="map-pin-sm mo-trust-icon flex-shrink-0">
                    <LuKeyRound size={17} />
                  </div>
                  <div>
                    <div className="fw-semibold text-dark">
                      Two-Factor Authentication (2FA) Active
                    </div>
                    <div className="dash-stat-sub">
                      Secured via Hardware Key &amp; SMS OTP (+91 98102 *****)
                    </div>
                  </div>
                </div>
                <button type="button" className="fp-view-btn px-3 py-2 align-self-start align-self-sm-center">
                  Configure Authenticator
                </button>
              </div>

              <div className="row  mb-3">
                <div className="col-md-4 mb-3">
                  <label className="form-label dash-stat-label">Current Password</label>
                  <input type="password" className="form-control dash-select" defaultValue="••••••••••••" />
                </div>
                <div className="col-md-4 mb-3" >
                  <label className="form-label dash-stat-label">New Strong Password</label>
                  <input type="password" className="form-control dash-select" placeholder="At least 12 characters" />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label dash-stat-label">Confirm New Password</label>
                  <input type="password" className="form-control dash-select" placeholder="Repeat new password" />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="fw-semibold text-dark">
                  Active Logged-In Sessions
                </div>
                <button type="button" className="btn btn-link p-0 text-danger text-decoration-none">
                  Terminate All Other Sessions
                </button>
              </div>

              <div className="d-flex flex-column gap-2">
                <div className="ro-dest-box p-2 px-3 d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <LuMonitor size={16} className="text-green" />
                    <div>
                      <div className="fw-semibold text-dark">
                        Chrome 122 on macOS Sonoma · Noida, India{' '}
                        <span className="dash-state-pill delivered fz-12 ms-1">This Device</span>
                      </div>
                      <div className="dash-stat-sub">
                        IP: 182.72.19.102 · Active Now
                      </div>
                    </div>
                  </div>
                  <span className="dash-dot-green"></span>
                </div>

                <div className="ro-dest-box p-2 px-3 d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <LuSmartphone size={16} className="text-muted" />
                    <div>
                      <div className="fw-semibold text-dark">
                        TORVIX Fleet App on iPhone 15 Pro · New Delhi
                      </div>
                      <div className="dash-stat-sub">
                        IP: 49.36.128.44 · Last active 2 hours ago
                      </div>
                    </div>
                  </div>
                  <button type="button" className="btn btn-link p-0 text-muted text-decoration-none">
                    Revoke
                  </button>
                </div>
              </div>
            </div>
            )}

            {activeTab === 'notifications' && (
            <div className="dash-card mb-3">
              <div className="d-flex align-items-start gap-2 mb-3 pb-3 border-bottom-light">
                <div className="dash-stat-icon mo-trust-icon flex-shrink-0 mt-1">
                  <LuBell size={17} />
                </div>
                <div>
                  <h5 className="dash-card-heading mb-1">Notification &amp; Telemetry Alerts</h5>
                  <p className="dash-stat-sub mb-0">
                    Configure real-time bowser dispatch alerts, GST e-invoice notifications, and low-tank threshold warnings.
                  </p>
                </div>
              </div>

              <div className="d-flex flex-column gap-3 mb-3">
                <div className="ro-dest-box p-3">
                  <label className="remember-check d-flex gap-2 cursor-pointer mb-0">
                    <input type="checkbox" defaultChecked className="remember-checkbox mt-1" />
                    <span>
                      <strong className="d-block remember-title">Live Bowser Dispatch &amp; ETA SMS / WhatsApp</strong>
                      <small className="remember-sub">Instant alerts when bowser departs terminal, enters geofence, and completes metering.</small>
                    </span>
                  </label>
                </div>
                <div className="ro-dest-box p-3">
                  <label className="remember-check d-flex gap-2 cursor-pointer mb-0">
                    <input type="checkbox" defaultChecked className="remember-checkbox mt-1" />
                    <span>
                      <strong className="d-block remember-title">Automated GST E-Invoice &amp; Calibration Slips</strong>
                      <small className="remember-sub">Send digitally signed PDF invoices and NABL density reports to accounts@malhotrainfra.com.</small>
                    </span>
                  </label>
                </div>
                <div className="ro-dest-box p-3">
                  <label className="remember-check d-flex gap-2 cursor-pointer mb-0">
                    <input type="checkbox" defaultChecked className="remember-checkbox mt-1" />
                    <span>
                      <strong className="d-block remember-title">IoT Tank Low-Level Replenishment Warning</strong>
                      <small className="remember-sub">Trigger priority procurement alert when yard storage drops below 20% capacity.</small>
                    </span>
                  </label>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="fp-view-btn px-3 py-2">Reset Defaults</button>
                <button type="button" className="dash-add-btn px-3 py-2 border-0">Save Notification Preferences</button>
              </div>
            </div>
            )}
          </div>
        </div>

    
        {/* Bottom 4 Features Strip */}
        <div className="row mt-4">
          {[
            { icon: <LuFlaskConical  />, title: 'BS-VI Lab Certified', desc: 'Direct refinery batch testing' },
            { icon: <LuGauge  />, title: 'Legal Metrology Flow Meters', desc: 'Tamper-proof digital encoders' },
            { icon: <LuMail  />, title: 'Instant GST ITC Sync', desc: 'GSTR-1 IRN hash within 10 mins' },
            { icon: <LuHeadphones />, title: '24/7 Dedicated Ops Desk', desc: 'Direct hotline to dispatch engineers' },
          ].map((item, idx) => (
            <div key={idx} className="col-lg-3 col-md-6 col-sm-12 mb-3">
              <div className="fuel-quality-box">
                <div className="fuel-quality-icon-box">
                  <span className='align-content-center'>{item.icon}</span>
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

export default AccountSetting
