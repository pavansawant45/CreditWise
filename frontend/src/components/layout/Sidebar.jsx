import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import { navItems } from './navItems.js'

function Sidebar() {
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
    </aside>
  )
}

export default Sidebar
