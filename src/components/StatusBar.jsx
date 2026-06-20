import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#tech-vault' },
  { label: 'Process', href: '#methodology' },
  { label: 'Contact', href: '#contact' },
]

export default function StatusBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function go(href) {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="status-bar glass">
      <div className="status-bar-inner">
        {/* Brand */}
        <a
          href="#hero"
          className="mono status-brand"
          onClick={e => { e.preventDefault(); go('#hero') }}
        >
          <span className="status-dot" />
          ezra<span style={{ color: 'var(--cyan)' }}>.sys</span>
        </a>

        {/* Desktop nav */}
        <nav className="nav-links-desktop">
          {NAV_LINKS.map(link => (
            <button
              key={link.label}
              className="nav-link"
              onClick={() => go(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span className="mono" style={{ fontSize: 11, color: 'var(--cyan)' }}>
            {menuOpen ? '✕ CLOSE' : '☰ MENU'}
          </span>
        </button>
      </div>

      {/* Mobile dropdown */}
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_LINKS.map(link => (
          <button
            key={link.label}
            className="nav-link mobile-nav-link"
            onClick={() => go(link.href)}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
