import { Link } from 'react-router-dom'
import './Navbar.css'

/**
 * Navbar Component
 * Fixed top navigation bar for Sanos y Salvos platform.
 * Displays brand logo/title on the left and navigation links on the right.
 */
const Navbar = () => {
  const navLinks = [
    { label: 'Inicio',       to: '/',  icon: '🏠' },
    { label: 'Mis Reportes', to: '/crear-reporte',  icon: '📋' },
    { label: 'Cerrar Sesión', to: '#', icon: '🔒', isLogout: true },
  ]

  const handleLinkClick = (e, isLogout) => {
    if (isLogout) {
      e.preventDefault()
      localStorage.removeItem('usuarioId')
      window.location.href = '/login'
    }
  }

  return (
    <header className="navbar" role="banner">
      <nav className="navbar__inner" aria-label="Navegación principal">

        {/* ── Brand / Logo ── */}
        <Link to="/" className="navbar__brand" aria-label="Sanos y Salvos - Inicio">
          <div className="navbar__logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Paw icon paths */}
              <ellipse cx="10" cy="8"  rx="3.2" ry="4"   fill="currentColor" opacity="0.9"/>
              <ellipse cx="18" cy="8"  rx="3.2" ry="4"   fill="currentColor" opacity="0.9"/>
              <ellipse cx="5"  cy="14" rx="2.5" ry="3.2" fill="currentColor" opacity="0.7"/>
              <ellipse cx="23" cy="14" rx="2.5" ry="3.2" fill="currentColor" opacity="0.7"/>
              <path
                d="M14 12c-4.5 0-8 3-8 6.5 0 2.5 2 4.5 4.5 4.5.8 0 1.5-.2 2.2-.5.8-.3 1.6-.5 2.3-.5s1.5.2 2.3.5c.7.3 1.4.5 2.2.5 2.5 0 4.5-2 4.5-4.5C24 15 20.5 12 14 12z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="navbar__title">
            Sanos<span className="navbar__title-accent"> y Salvos</span>
          </span>
        </Link>

        {/* ── Navigation Links ── */}
        <ul className="navbar__links" role="list">
          {navLinks.map(({ label, to, icon, isLogout }) => (
            <li key={label}>
              <Link
                to={to}
                className={`navbar__link${isLogout ? ' navbar__link--logout' : ''}`}
                aria-label={label}
                onClick={(e) => handleLinkClick(e, isLogout)}
              >
                <span className="navbar__link-icon" aria-hidden="true">{icon}</span>
                <span className="navbar__link-label">{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Mobile hamburger (cosmetic) ── */}
        <button className="navbar__hamburger" aria-label="Abrir menú" aria-expanded="false">
          <span /><span /><span />
        </button>
      </nav>
    </header>
  )
}

export default Navbar
