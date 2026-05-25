import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import './Layout.css'

/**
 * Layout Component
 * Root wrapper that places the Navbar at the top, main content in the middle,
 * and a Footer at the bottom. Uses CSS flex-column to fill the viewport height.
 *
 * @param {React.ReactNode} children - Page content to render between nav and footer
 */
const Layout = ({ children }) => {
  const currentYear = new Date().getFullYear()
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  return (
    <div className="layout">
      {/* ── Fixed Top Navigation ── */}
      {!isLoginPage && <Navbar />}

      {/* ── Main Content Area ── */}
      <main className="layout__main" id="main-content" role="main">
        {children}
      </main>

      {/* ── Footer ── */}
      {!isLoginPage && (
        <footer className="layout__footer" role="contentinfo">
          <div className="footer__inner">
            {/* Brand column */}
            <div className="footer__brand">
              <div className="footer__logo" aria-hidden="true">🐾</div>
              <div>
                <p className="footer__name">Sanos y Salvos</p>
                <p className="footer__tagline">Reuniendo mascotas con sus familias</p>
              </div>
            </div>

            {/* Quick links */}
            <nav className="footer__links" aria-label="Footer navigation">
              <a href="#" className="footer__link">Inicio</a>
              <a href="#" className="footer__link">Mis Reportes</a>
              <a href="#" className="footer__link">Privacidad</a>
              <a href="#" className="footer__link">Contacto</a>
            </nav>

            {/* Copyright */}
            <p className="footer__copy">
              © {currentYear} Sanos y Salvos. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      )}
    </div>
  )
}

export default Layout
