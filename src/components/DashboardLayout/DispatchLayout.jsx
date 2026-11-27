import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function DispatchLayout() {
  return (
    <div className="dashboard-layout-wrapper">
      <Header />
      <main className="dashboard-main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default DispatchLayout
