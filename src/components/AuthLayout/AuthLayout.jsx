import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function AuthLayout() {
    return (
        <div className="login-page-wrapper">
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}

export default AuthLayout
