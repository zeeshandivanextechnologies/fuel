import { Link } from 'react-router-dom'
import { LuHeadphones, LuUser } from 'react-icons/lu'

function Header() {
    return (
        <header className="login-topbar">
            <div className="container-fluid px-lg-5 px-3">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-3">
                        <Link to="/" className="d-inline-flex align-items-center">
                            <img src="/logo_02.png" alt="TORVIX" className="login-topbar-logo" />
                        </Link>
                        <span className="login-topbar-divider d-none d-sm-inline-block"></span>
                        <span className="login-topbar-subtitle d-none d-sm-inline-block">ENERGY DISPATCH</span>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <div className="login-tls-badge d-none d-md-inline-flex align-items-center gap-2">
                            <span className="tls-dot"></span>
                            <span>TLS 1.3 256-BIT SECURE</span>
                        </div>
                        <div className="login-desk-info d-none d-lg-inline-flex align-items-center gap-2">
                            <LuHeadphones size={15} className='head-phone-icon' />
                            <span>24/7 Operations Desk <strong className='trvx-bold'>1-800-555-TRVX</strong></span>
                        </div>
                        <button type="button" className="login-user-btn" aria-label="User Profile">
                            <LuUser size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
