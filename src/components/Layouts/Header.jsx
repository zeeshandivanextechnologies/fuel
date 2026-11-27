import { Link, NavLink } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'

function Header() {
  const navLinks = [
    { title: 'Home', to: '/' },
    { title: 'Solutions', to: '/solutions' },
    { title: 'Industries', to: '/industries' },
    { title: 'How It Works', to: '/how-it-works' },
    { title: 'About Us', to: '/about-us' },
    { title: 'Contact', to: '/contact' },
  ]

  // Function to close bootstrap collapse on navigation click in mobile
  const closeNavbar = () => {
    const navbarCollapse = document.getElementById('navbarTorvixNav')
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const toggler = document.querySelector('.navbar-toggler')
      if (toggler) toggler.click()
    }
  }

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    closeNavbar()
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid px-lg-5 px-3">
          {/* Logo */}
          <Link
            to="/"
            className="navbar-brand py-0 me-0 me-lg-4"
            onClick={closeNavbar}
          >
            <img src="/logo.png" alt="TORVIX" className="header-logo" />
          </Link>

          {/* Bootstrap Standard Navbar Toggler Button */}
          <button
            className="navbar-toggler shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTorvixNav"
            aria-controls="navbarTorvixNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarTorvixNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
              {navLinks.map((link, index) => (
                <li key={index} className="nav-item">
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={closeNavbar}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.title}
                    <span className="active-dot"></span>
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Right Side Actions inside Collapse (Shows on desktop & mobile both) */}
            <div className="navbar-actions d-flex align-items-lg-center flex-column flex-lg-row gap-3 pt-3 pt-lg-0">
              <div className="status-badge d-inline-flex align-items-center align-self-start align-self-lg-center">
                <span className="status-dot"></span>
                <span className="status-text">AVAILABLE 24/7</span>
              </div>

              <div className="d-inline-flex align-items-center align-self-start align-self-lg-center">
                <Link to="/login" onClick={closeNavbar} className="thm-btn-two">
                  Login
                </Link>
              </div>

              <Link
                to="/request-onboarding"
                className="thm-btn d-inline-flex align-items-center justify-content-center gap-1"
                onClick={closeNavbar}
              >
                <span>Get Started</span>
                <LuArrowUpRight className="arrow-icon" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
