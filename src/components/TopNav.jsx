import { NavLink } from 'react-router-dom'

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Team', to: '/team' },
  { label: 'Konzept', to: '/konzept' },
  { label: 'Fotos', to: '/fotos' },
  { label: 'Öffnungszeiten', to: '/oeffnungszeiten' },
  { label: 'Kontakt', to: '/kontakt' },
  { label: 'Anmeldungsformulare', to: '/anmeldungsformulare' },
  { label: 'Angebot und Preise', to: '/angebot-und-preise' },
  { label: 'Frühe Sprachbildung', to: '/fruehe-sprachbildung' },
]

export default function TopNav({ menuOpen, onToggleMenu, onCloseMenu }) {
  return (
    <>
      <div className="topnav">
        <div className="topnav-inner">
          <button className="topnav-hamburger" onClick={onToggleMenu} aria-label="Menü öffnen">
            <span />
            <span />
            <span />
          </button>

          <div className="topnav-links" aria-label="Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `topnav-link ${isActive ? 'active' : ''}`}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <div className={`nav-overlay ${menuOpen ? 'open' : ''}`} onClick={onCloseMenu} />

      <nav className={`nav-sidebar ${menuOpen ? 'open' : ''}`} aria-label="Navigation (mobil)">
        <button className="nav-close" onClick={onCloseMenu} aria-label="Menü schliessen">
          ×
        </button>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={onCloseMenu}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

