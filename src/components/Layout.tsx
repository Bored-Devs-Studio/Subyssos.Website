import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import PlayBadge from './PlayBadge'
import { SUPPORT_EMAIL } from '../site'

function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? 'dark',
  )
  const next = theme === 'dark' ? 'light' : 'dark'
  const flip = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('subyssos-theme', next)
    } catch {
      /* private mode */
    }
    setTheme(next)
  }
  return (
    <button
      className="theme-toggle"
      onClick={flip}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link${isActive ? ' active' : ''}`

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="Subyssos home">
            <Logo />
          </Link>

          <nav className="site-nav" aria-label="Main">
            <Link to="/#features" className="nav-link" onClick={close}>
              Features
            </Link>
            <NavLink to="/privacy" className={navLinkClass} onClick={close}>
              Privacy
            </NavLink>
            <NavLink to="/terms" className={navLinkClass} onClick={close}>
              Terms
            </NavLink>
            <NavLink to="/support" className={navLinkClass} onClick={close}>
              Support
            </NavLink>
            <PlayBadge variant="pill" className="nav-cta" />
            <ThemeToggle />
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <button
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile">
            <Link to="/#features" onClick={close}>
              Features
            </Link>
            <NavLink to="/privacy" onClick={close}>
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" onClick={close}>
              Terms of Service
            </NavLink>
            <NavLink to="/support" onClick={close}>
              Support
            </NavLink>
            <PlayBadge variant="pill" />
          </nav>
        )}
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Logo size={22} />
              <p>
                A local-first subscription manager for Android. No account, no
                cloud, no ads. Your data stays on your device until you back it
                up.
              </p>
            </div>
            <div>
              <h4>Product</h4>
              <Link to="/#features">Features</Link>
              <a href="https://play.google.com/store/apps/details?id=com.subyssos" target="_blank" rel="noreferrer noopener">
                Google Play
              </a>
            </div>
            <div>
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
            <div>
              <h4>Support</h4>
              <Link to="/support">Help &amp; FAQ</Link>
              <a href={`mailto:${SUPPORT_EMAIL}`}>Contact us</a>
            </div>
          </div>
          <div className="footer-legal">
            <p>
              Netflix, Spotify, YouTube, Disney+, HBO Max, Apple TV+, Apple
              Music, Google One, Headspace, Strava, Planet Fitness, ChatGPT,
              Notion, Duolingo and all other service names and logos are
              trademarks of their respective owners, used for identification
              only. Their use does not imply affiliation or endorsement.
            </p>
            <p className="footer-copy">
              © 2026 Bored Devs Studio · subyssos.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
