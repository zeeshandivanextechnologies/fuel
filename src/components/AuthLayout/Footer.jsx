function Footer() {
    return (
        <footer className="login-bottom-footer">
            <div className="container-fluid px-lg-5 px-3">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2 footer-status-left">
                        <span className="status-dot-green"></span>
                        <span className='dispatch-gateway'>Dispatch Gateway: <strong className="dispatch-operation">Operational</strong></span>
                        <span className='gateway-dots'></span>
                        <span className='tele-grid'>Telemetry Grid Node US-EAST-04</span>
                    </div>
                    <div className="d-flex align-items-center flex-wrap gap-3 footer-status-right">
                        <span className='torvic-certi'>SOC-2 TYPE II CERTIFIED</span>
                        <span className='torvic-certi'>DOT 49 CFR COMPLIANT</span>
                        <span className='torvic-certi torvix-inc'>&copy; 2026 TORVIX Logistics Inc.</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
