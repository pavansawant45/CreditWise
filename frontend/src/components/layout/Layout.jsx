import { LogOut } from 'lucide-react'
import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import LoadMessage from '../common/LoadMessage.jsx'
import { useAuth } from '../../context/useAuth.js'
import Footer from './Footer.jsx'
import Logo from './Logo.jsx'
import MobileNav from './MobileNav.jsx'
import Sidebar from './Sidebar.jsx'
import '../../styles/layout.css'
import '../../styles/auth.css'

function Layout() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  // Start each page at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  async function handleLogout() {
    setIsLoggingOut(true)
    await logout()
    setIsLoggingOut(false)
  }

  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Sidebar />
      <div className="layout-body">
        <header className="mobile-header">
          <Logo />
          <div className="mobile-header-account">
            <span className="mobile-account-name">{user?.name || user?.email}</span>
            <button
              className="mobile-logout"
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={18} aria-hidden="true" />
              <span>Log out</span>
            </button>
          </div>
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
