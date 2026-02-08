import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import TopNav from './TopNav'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" aria-label="Home">
            <img className="site-logos" src="/images/logos.png" alt="Spielgruppe Mondolino Logos" />
          </Link>

          <div className="site-title">
            <Link to="/">
              Mondolino Spielgruppen
              <br />
              Räume für Kinder
            </Link>
          </div>
        </div>
      </header>

      <TopNav
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-contact">
            <h3>Kontakt</h3>
            <p>Anna Rizzello</p>
            <p>Spielgruppe Mondolino</p>
            <p>Einsiedlerstrasse 292</p>
            <p>8810 Horgen</p>
            <p>079 296 78 22</p>
            <p>
              <a href="mailto:info@spielgruppemondolino.ch">info@spielgruppemondolino.ch</a>
            </p>
            <p>
              <a
                href="https://m.facebook.com/Spielgruppemondolino/"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://m.facebook.com/Spielgruppemondolino/
              </a>
            </p>
          </div>

          <div className="footer-logos">
            <img src="/images/partner-spielgruppen.jpg" alt="Spielgruppen Schweiz" />
            <img src="/images/partner-sslv.png" alt="SSLV" />
            <img src="/images/partner-zahnfreundlich.png" alt="Zahnfreundlich" />
          </div>

          <div className="footer-social">
            <a
              href="https://m.facebook.com/Spielgruppemondolino/"
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="mailto:info@spielgruppemondolino.ch" className="social-icon" aria-label="E-Mail" title="E-Mail">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" fill="none" stroke="white" strokeWidth="2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cookie-Richtlinie
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Anmelden
          </a>
        </div>
      </footer>

      <button
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Nach oben scrollen"
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 4l-8 8h5v8h6v-8h5z" />
        </svg>
      </button>
    </>
  )
}

