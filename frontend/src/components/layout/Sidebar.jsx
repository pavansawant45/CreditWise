import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/useAuth.js'
import Logo from './Logo.jsx'
import { navItems } from './navItems.js'

function Sidebar() {
  const { user, logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)
    await logout()
    setIsLoggingOut(false)
  }

  return (
    <aside className="sidebar">
      <Logo />
      <nav className="sidebar-nav" aria-label="Main">
        {navItems.map(({ path, label, Icon }) => (
          <NavLink key={path} to={path} className="sidebar-link">
            <Icon size={19} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-account">
        <span className="sidebar-account-name">{user?.name || user?.email}</span>
        {user?.name && <span className="sidebar-account-email">{user.email}</span>}
        <button
          className="sidebar-logout"
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          <LogOut size={17} aria-hidden="true" />
          {isLoggingOut ? 'Logging out…' : 'Log out'}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
