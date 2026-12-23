import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import LoadMessage from '../common/LoadMessage.jsx'
import Footer from './Footer.jsx'
import Logo from './Logo.jsx'
import MobileNav from './MobileNav.jsx'
import Sidebar from './Sidebar.jsx'
import '../../styles/layout.css'

function Layout() {
  const { pathname } = useLocation()

  // Start each page at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Sidebar />
      <div className="layout-body">
        <header className="mobile-header">
          <Logo />
        </header>
        <main id="main" className="main" tabIndex={-1}>
          <Suspense fallback={<LoadMessage />}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
      <MobileNav />
    </div>
  )
}

export default Layout
