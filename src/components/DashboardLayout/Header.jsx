import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LuMapPin, LuChevronDown, LuBell, LuUser, LuKeyRound, LuCreditCard, LuLogOut, LuTruck, LuCircleCheck, LuShieldCheck, LuCheck } from 'react-icons/lu'

function Header() {
    const [selectedHub, setSelectedHub] = useState('Noida Industrial Hub')

    const hubs = [
        'Noida Industrial Hub',
        'Gurugram Logistics Park',
        'Manesar Auto Corridor',
        'Bhiwandi Freight Terminal',
    ]
    const navigate = useNavigate()
    const [showLogoutModal, setShowLogoutModal] = useState(false)

    useEffect(() => {
        const val = showLogoutModal ? 'hidden' : ''
        document.documentElement.style.overflow = val
        document.body.style.overflow = val
        return () => {
            document.documentElement.style.overflow = ''
            document.body.style.overflow = ''
        }
    }, [showLogoutModal])

    const navLinks = [
        { title: 'Home', path: '/dispatch' },
        { title: 'Order Fuel', path: '/dispatch/fuel-procurement' },
        { title: 'My Orders', path: '/dispatch/my-orders' },
        { title: 'Order History', path: '/dispatch/order-history' },
    ]

    const closeNavbar = () => {
        const navbarCollapse = document.getElementById('dashboardNavbarNav')
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const toggler = document.querySelector('.dashboard-header .navbar-toggler')
            if (toggler) toggler.click()
        }
    }

    return (
        <header className="dashboard-header">
            <nav className="navbar navbar-expand-lg">
                <div className="container-fluid px-lg-5 px-3">
                    {/* Left Brand */}
                    <Link to="/dispatch" className="navbar-brand py-0 me-0 d-flex align-items-center gap-2" onClick={closeNavbar}>
                        <img src="/torvix_logo_001.png" alt="TORVIX" className="dashboard-logo" />
                        <div className="d-none d-sm-flex flex-column lh-1 torvix-logo-bx">
                            <span className="dash-brand-title">TORVIX</span>
                            <span className="dash-brand-sub">ENERGY DISPATCH</span>
                        </div>
                    </Link>

                    {/* Mobile Toggler */}
                    <button
                        className="navbar-toggler shadow-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#dashboardNavbarNav"
                        aria-controls="dashboardNavbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Collapsible Content */}
                    <div className="collapse navbar-collapse" id="dashboardNavbarNav">
                        {/* Center Pill Navigation */}
                        <ul className="navbar-nav mx-auto my-3 my-lg-0 dashboard-nav-pill">
                            {navLinks.map((link, idx) => (
                                <li key={idx} className="nav-item">
                                    <NavLink
                                        to={link.path}
                                        end={link.path === '/dispatch'}
                                        onClick={closeNavbar}
                                        className={({ isActive }) =>
                                            `dash-nav-link ${isActive ? 'active' : ''}`
                                        }
                                    >
                                        {link.title}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        <div className="dashboard-actions d-flex align-items-lg-center flex-column flex-lg-row gap-3 pt-2 pt-lg-0">
                            <div className="dropdown">
                                <button
                                    type="button"
                                    className="dash-location-btn d-inline-flex align-items-center gap-2 align-self-start align-self-lg-center"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <LuMapPin size={14} className="dash-loc-icon" />
                                    <span>{selectedHub}</span>
                                    <LuChevronDown size={14} className="dash-chevron" />
                                </button>

                                <ul className="dropdown-menu dropdown-menu-end dash-user-dropdown">
                                    <li className="dash-dropdown-header">
                                        <div className="dash-dd-name">Select Dispatch Hub</div>
                                    </li>
                                    <li><hr className="dropdown-divider my-1" /></li>
                                    {hubs.map((hub) => (
                                        <li key={hub}>
                                            <button
                                                type="button"
                                                className="dropdown-item dash-dd-item d-flex align-items-center justify-content-between gap-2"
                                                onClick={() => setSelectedHub(hub)}
                                            >
                                                <span>{hub}</span>
                                                {selectedHub === hub && <LuCheck size={14} className="text-green" />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="d-flex align-items-center gap-3">

                                <div className="dropdown">
                                    <button
                                        type="button"
                                        className="dash-bell-btn position-relative border-0"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                        aria-label="Notifications"
                                    >
                                        <LuBell size={17} />
                                        <span className="dash-bell-dot"></span>
                                    </button>

                                    <div className="dropdown-menu dropdown-menu-end dash-notif-dropdown">
                                        <div className="d-flex align-items-center justify-content-between dash-notif-header">
                                            <span className="dash-dd-name">Notifications</span>
                                            <span className="dash-notif-badge">2 New</span>
                                        </div>
                                        <hr className="dropdown-divider my-1" />
                                        <div className="dash-notif-list">
                                            <a href="javascript:void(0)" className="dropdown-item dash-notif-item d-flex align-items-start gap-2">
                                                <div className="dash-notif-icon">
                                                    <LuTruck size={15} />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <div className="dash-notif-title">Tanker #TX-402 En Route</div>
                                                    <div className="dash-notif-sub">ETA 18 mins to Noida Yard #4</div>
                                                    <div className="dash-notif-time">2 mins ago</div>
                                                </div>
                                            </a>
                                            <a href="javascript:void(0)" className="dropdown-item dash-notif-item d-flex align-items-start gap-2">
                                                <div className="dash-notif-icon">
                                                    <LuCircleCheck size={15} />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <div className="dash-notif-title">5,000L Diesel Delivered</div>
                                                    <div className="dash-notif-sub">Digital receipt &amp; flow log ready</div>
                                                    <div className="dash-notif-time">1 hour ago</div>
                                                </div>
                                            </a>
                                            <a href="javascript:void(0)" className="dropdown-item dash-notif-item d-flex align-items-start gap-2">
                                                <div className="dash-notif-icon">
                                                    <LuShieldCheck size={15} />
                                                </div>
                                                <div className="flex-grow-1">
                                                    <div className="dash-notif-title">PESO Calibration Verified</div>
                                                    <div className="dash-notif-sub">Zero volumetric drift confirmed</div>
                                                    <div className="dash-notif-time">Yesterday</div>
                                                </div>
                                            </a>
                                        </div>
                                        <hr className="dropdown-divider my-1" />
                                        <div className="text-center pt-1">
                                            <Link to="/dispatch/notifications" className="dash-notif-viewall">View All Notifications</Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="dropdown">
                                    <button
                                        type="button"
                                        className="dash-user-profile d-inline-flex align-items-center gap-2 border-0 bg-transparent p-0"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <div className="dash-user-avatar d-flex align-items-center justify-content-center">
                                            <LuUser size={16} />
                                        </div>
                                        <div className="d-flex flex-column lh-sm text-start">
                                            <span className="dash-user-name">Vikram Malhotra</span>
                                            <span className="dash-user-role">Business Account</span>
                                        </div>
                                        <LuChevronDown size={14} className="dash-chevron ms-1" />
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end dash-user-dropdown">
                                        <li className="dash-dropdown-header">
                                            <div className="dash-dd-name">Vikram Malhotra</div>
                                            <div className="dash-dd-email">vikram.malhotra@malhotrainfra.com</div>
                                        </li>
                                        <li><hr className="dropdown-divider my-1" /></li>
                                        <li>
                                            <Link to="/dispatch/account-settings" className="dropdown-item dash-dd-item d-flex align-items-center gap-2" onClick={closeNavbar}>
                                                <LuUser size={15} />
                                                <span>My Profile & Settings</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/dispatch/order-history" className="dropdown-item dash-dd-item d-flex align-items-center gap-2" onClick={closeNavbar}>
                                                <LuCreditCard size={15} />
                                                <span>Billing & Credit</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/dispatch/notifications" className="dropdown-item dash-dd-item d-flex align-items-center gap-2" onClick={closeNavbar}>
                                                <LuBell size={15} />
                                                <span>Notifications</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/dispatch/help-support" className="dropdown-item dash-dd-item d-flex align-items-center gap-2" onClick={closeNavbar}>
                                                <LuShieldCheck size={15} />
                                                <span>Help & Support</span>
                                            </Link>
                                        </li>
                                        
                                        
                                        <li><hr className="dropdown-divider my-1" /></li>
                                        <li>
                                            <button
                                                type="button"
                                                className="dropdown-item dash-dd-item dash-dd-logout d-flex align-items-center gap-2"
                                                onClick={() => {
                                                    closeNavbar()
                                                    setShowLogoutModal(true)
                                                }}
                                            >
                                                <LuLogOut size={15} />
                                                <span>Sign Out</span>
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Logout Confirmation Modal */}
            {showLogoutModal && (
                <div
                    className="modal fade show d-block torvix-modal-backdrop"
                    tabIndex="-1"
                    role="dialog"
                    onClick={() => setShowLogoutModal(false)}
                >
                    <div
                        className="modal-dialog modal-dialog-centered torvix-modal-dialog"
                        role="document"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                            <div className="modal-body p-4 text-center">
                                <div className="dash-stat-icon mx-auto mb-3 mo-empty-icon">
                                    <LuLogOut size={24} />
                                </div>
                                <h5 className="dash-card-heading mb-2">Sign Out of TORVIX?</h5>
                                <p className="dash-stat-sub mb-4">
                                    Are you sure you want to end your current dispatch terminal session?
                                </p>
                                <div className="d-flex justify-content-center gap-2">
                                    <button
                                        type="button"
                                        className="fp-view-btn px-4 py-2 flex-grow-1"
                                        onClick={() => setShowLogoutModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="button"
                                        className="dash-add-btn px-4 py-2 border-0 flex-grow-1"
                                        onClick={() => {
                                            setShowLogoutModal(false)
                                            navigate('/login')
                                        }}
                                    >
                                        Yes, Sign Out
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header
