import { NavLink } from 'react-router-dom'
import { navItems } from './navItems.js'

// Fixed bar at the bottom of small screens. CSS hides it on desktop.
function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Main">
      {navItems.map(({ path, shortLabel, Icon }) => (
        <NavLink key={path} to={path} className="mobile-nav-link">
          <Icon size={21} aria-hidden="true" />
          {shortLabel}
        </NavLink>
      ))}
    </nav>
  )
}

export default MobileNav
