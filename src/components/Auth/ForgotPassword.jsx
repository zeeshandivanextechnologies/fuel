import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    LuLock,
    LuMail,
    LuSmartphone,
    LuBuilding2,
    LuShieldCheck,
    LuFileCheck2,
    LuRadio,
    LuGauge,
    LuHeadphones,
    LuUser,
    LuFuel,
    LuCircleCheck,
    LuArrowRight,
    LuChevronRight,
} from 'react-icons/lu'

function ForgotPassword() {
    const [resetMode, setResetMode] = useState('email')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return (
        <main className="login-main-content">
                <div className="container-fluid px-lg-5 px-3">
                    <div className="row align-items-stretch mb-5">
                        <div className=" col-lg-5 ">
                            <div className="login-bowser-card mb-4">
                                <div className="bowser-img-box position-relative">
                                    <img
                                        src="/about_01.jpg"
                                        alt="Automated Bowser Unit #TX-402"
                                        className="img-fluid w-100 bowser-img"
                                    />
                                    <div className="bowser-top-pill position-absolute d-inline-flex align-items-center gap-2">
                                        <span className="bowser-dot"></span>
                                        <span>AUTOMATED BOWSER UNIT #TX-402</span>
                                    </div>
                                    <div className="bowser-bottom-overlay position-absolute">
                                        <div className="d-flex align-items-center justify-content-between mb-1">
                                            <span className="bowser-tag-left">DIRECT SITE DELIVERY</span>
                                            <span className="bowser-tag-right">IOT CALIBRATED FLOW</span>
                                        </div>
                                        <h4 className="bowser-overlay-title mb-0">
                                            Zero Spill. 100% Volumetric Precision.
                                        </h4>
                                    </div>
                                </div>

                                <div className='fuel-range-card'>
                                    <div className="row">
                                        <div className="col-4">
                                            <div className="bowser-stat-box text-center">
                                                <div className="stat-kicker">FLEET RANGE</div>
                                                <div className="stat-main">5,000L</div>
                                                <div className="stat-sub">Multi-Chamber</div>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="bowser-stat-box text-center">
                                                <div className="stat-kicker">FLOW METER</div>
                                                <div className="stat-main micro-motion">Micro-Motion</div>
                                                <div className="stat-sub">Density Tracked</div>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="bowser-stat-box text-center">
                                                <div className="stat-kicker">PURITY CHECK</div>
                                                <div className="stat-main">99.99%</div>
                                                <div className="stat-sub">Hydro-Sensor</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Verified Enterprise Client Card */}
                            <div className="login-client-card mb-5">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <div className="d-flex align-items-center gap-2 client-card-kicker">
                                        <LuBuilding2 size={14} className='building-icon' />
                                        <h6>VERIFIED ENTERPRISE CLIENT</h6>
                                    </div>
                                    <span className="tier-badge">Active Tier-1</span>
                                </div>

                                <div className='malhotra-card'>
                                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-1 ">
                                        <h6 className="client-company mb-0">Malhotra Heavy Infrastructure Pvt. Ltd.</h6>
                                        <span className="client-location">Noida Expressway Yard #4</span>
                                    </div>

                                    <div className="client-dispensed-meta d-flex align-items-center gap-2 ">
                                        <h6><LuCircleCheck size={13} className="text-green" />
                                            <span>12,400L Dispensed Yesterday</span></h6>
                                        <span>•</span>
                                        <span className='rfid-tag'>RFID Automated Log</span>
                                    </div>

                                </div>

                                <p className="client-quote mb-2">
                                    “TORVIX eliminated generator idle downtime across our 8 infrastructure mega-yards. The geofenced smart bowser arrives on scheduled hours with real-time density and digital delivery notes.”
                                </p>

                                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-2 border-top-light">
                                    <span className="client-author">Vikram Malhotra — Director of Fleet Operations</span>
                                    <span className="client-since">Client since 2023</span>
                                </div>
                            </div>

                            <div className="login-compliance-row d-flex flex-wrap align-items-center gap-3">
                                <div className="d-inline-flex align-items-center gap-1 compliance-item">
                                    <LuShieldCheck size={14} className="check-icon" />
                                    <span>PESO Approved Dispense</span>
                                </div>
                                <div className="d-inline-flex align-items-center gap-1 compliance-item">
                                    <LuLock size={14} className="check-icon" />
                                    <span>ISO 27001 Data Security</span>
                                </div>
                                <div className="d-inline-flex align-items-center gap-1 compliance-item">
                                    <LuFileCheck2 size={14} className="check-icon" />
                                    <span>RBI / GST E-Invoice API</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Forgot Password Card */}
                        <div className="col-lg-7">
                            <div className="login-form-card ">
                                <div>
                                    {/* Card Top Meta */}
                                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                        <div className="gateway-pill d-inline-flex align-items-center gap-2">
                                            <span className="gateway-dot"></span>
                                            <span className='gateway-tag'>TORVIX ENTERPRISE GATEWAY V4.8</span>
                                        </div>
                                        <div className="ssl-meta d-inline-flex align-items-center gap-1">
                                            <LuLock size={13} className='check-icon' />
                                            <span>256-Bit SSL Encrypted</span>
                                        </div>
                                    </div>

                                    {/* Heading */}
                                    <h1 className="login-heading mb-2">Reset Terminal Access</h1>
                                    <p className="login-subtext mb-3">
                                        Enter your registered corporate email or verified yard dispatch mobile to receive a secure recovery link or one-time verification code
                                    </p>

                                    <div className="auth-mode-tabs mb-3">
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <button
                                                    type="button"
                                                    className={`auth-tab-btn w-100 d-flex align-items-center justify-content-center gap-2 ${resetMode === 'email' ? 'active' : ''}`}
                                                    onClick={() => setResetMode('email')}
                                                >
                                                    <LuMail size={15} className='check-icon' />
                                                    <span>Reset via Corporate Email</span>
                                                </button>
                                            </div>
                                            <div className="col-lg-6">
                                                <button
                                                    type="button"
                                                    className={`auth-tab-btn w-100 d-flex align-items-center justify-content-center gap-2 ${resetMode === 'otp' ? 'active' : ''}`}
                                                    onClick={() => setResetMode('otp')}
                                                >
                                                    <LuSmartphone size={15} className='check-icon' />
                                                    <span>Reset via Mobile OTP</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Forgot Password Form */}
                                    <form onSubmit={handleSubmit}>
                                        {resetMode === 'email' ? (
                                            <div className="mb-4">
                                                <div className="d-flex align-items-center justify-content-between mb-2">
                                                    <label className="login-label mb-0">Corporate Work Email</label>
                                                    <span className="login-label-meta">Company Domain Verified</span>
                                                </div>
                                                <div className="login-input-group d-flex align-items-center">
                                                    <LuBuilding2 size={16} className="input-icon" />
                                                    <input
                                                        type="email"
                                                        className="form-control login-input"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder="name@company.com"
                                                    />
                                                    <span className="sso-detect-badge">RECOVERY LINK</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="mb-4">
                                                <div className="d-flex align-items-center justify-content-between mb-2">
                                                    <label className="login-label mb-0">Verified Yard Dispatch Mobile</label>
                                                    <span className="login-label-meta">Instant SMS / WhatsApp OTP</span>
                                                </div>
                                                <div className="login-input-group d-flex align-items-center">
                                                    <LuSmartphone size={16} className="input-icon" />
                                                    <input
                                                        type="tel"
                                                        className="form-control login-input"
                                                        value={mobile}
                                                        onChange={(e) => setMobile(e.target.value)}
                                                        placeholder="+91 98XXX XXXXX"
                                                    />
                                                    <span className="sso-detect-badge">VERIFIED YARD</span>
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            className="btn-authorize w-100 d-flex align-items-center justify-content-center gap-2 mb-3"
                                        >
                                            <span>{resetMode === 'email' ? 'Send Recovery Link' : 'Send Verification OTP'}</span>
                                            <LuArrowRight size={18} />
                                        </button>
                                    </form>
                                </div>

                                {/* Bottom Back to Login Box */}
                                <div className="onboarding-box d-flex align-items-center justify-content-between flex-wrap gap-3 mt-4">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="onboarding-icon-box d-flex align-items-center justify-content-center">
                                            <LuFuel size={18} />
                                        </div>
                                        <div>
                                            <div className="onboarding-title">Remembered your terminal key?</div>
                                            <div className="onboarding-sub">Return to the enterprise sign-in gateway</div>
                                        </div>
                                    </div>
                                    <Link to="/login" className="onboarding-link d-inline-flex align-items-center gap-1">
                                        <span>Back to Sign In</span>
                                        <LuChevronRight size={15} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3 Info Cards Row */}
                    <div className="row ">
                        <div className="col-md-4">
                            <div className="login-info-card d-flex align-items-center gap-3 h-100">
                                <div className="info-icon-box">
                                    <LuRadio size={18} />
                                </div>
                                <div>
                                    <div className="info-card-title">
                                        <span className="info-dot"></span> North Corridor Hub (DEL-NCR)
                                    </div>
                                    <div className="info-card-sub">Live Dispatch Active • 99.98% On-Time</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="login-info-card d-flex align-items-center gap-3 h-100">
                                <div className="info-icon-box">
                                    <LuGauge size={18} />
                                </div>
                                <div>
                                    <div className="info-card-title">
                                        <span className="info-dot"></span> Automated Calibrated Flow
                                    </div>
                                    <div className="info-card-sub">Zero-Deviation Legal Metrology Certified</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="login-info-card d-flex align-items-center gap-3 h-100">
                                <div className="info-icon-box">
                                    <LuHeadphones size={18} />
                                </div>
                                <div>
                                    <div className="info-card-title">24/7 Energy Operations Helpline</div>
                                    <div className="info-card-sub text-green fw-bold">+91 120 499 8200 (Priority Dispatch)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
    )
}

export default ForgotPassword
