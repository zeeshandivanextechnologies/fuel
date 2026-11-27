import { LuHeadphones } from 'react-icons/lu'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="dashboard-footer">
            <div className="container-fluid px-lg-5 px-3">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="dash-footer-left">
                        <strong className="dash-footer-brand">TORVIX</strong> Industrial Logistics &copy; {currentYear} TORVIX Global Energy Systems
                    </div>
                    <div className="d-flex align-items-center flex-wrap gap-3 dash-footer-right">
                        <div className="d-inline-flex align-items-center gap-2">
                            <span className="dash-footer-dot"></span>
                            <span className="dash-footer-status">Dispatch Network Operational</span>
                        </div>
                        <div className="d-inline-flex align-items-center gap-2 dash-footer-ops">
                            <LuHeadphones size={14} />
                            <span>Ops Desk: +91 120 499 8200</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
