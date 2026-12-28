import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/profil', label: 'Profil' },
  { to: '/layanan', label: 'Program' },
  { to: '/berita', label: 'Berita' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/pengurus', label: 'Pengurus' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="SMP Muhammadiyah 1 Simpon, beranda">
          <img
            className="brand-logo"
            src="/logo-smp-muhammadiyah-1-simpon.png"
            alt=""
          />
          <span className="brand-copy">
            <strong>SMP Muhammadiyah 1</strong>
            <small>SIMPON · SURAKARTA</small>
          </span>
        </Link>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`primary-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Navigasi utama"
        >
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Beranda
          </NavLink>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeMenu}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/masuk" onClick={closeMenu} className="nav-portal">
            Portal Pengurus <span aria-hidden="true">↗</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
