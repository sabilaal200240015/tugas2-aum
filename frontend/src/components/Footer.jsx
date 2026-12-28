import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../services/api'

const navigation = [
  { to: '/profil', label: 'Profil Sekolah' },
  { to: '/layanan', label: 'Program & Layanan' },
  { to: '/berita', label: 'Berita' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/pengurus', label: 'Pengurus' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Footer() {
  const [tautan, setTautan] = useState([])

  useEffect(() => {
    apiFetch('/tautan/')
      .then((data) => setTautan(Array.isArray(data) ? data : data.results || []))
      .catch(() => setTautan([]))
  }, [])

  return (
    <footer className="site-footer">
      <div className="footer-main content-width">
        <div className="footer-school">
          <Link to="/" className="footer-brand">
            <img src="/logo-smp-muhammadiyah-1-simpon.png" alt="" />
            <span>
              <strong>SMP Muhammadiyah 1</strong>
              <small>SIMPON · SURAKARTA</small>
            </span>
          </Link>
          <p>
            Mendidik generasi berilmu, berakhlak mulia, dan siap berkarya
            berlandaskan nilai-nilai Islam.
          </p>
          <span className="footer-address">Jl. Simpon, Surakarta, Jawa Tengah</span>
        </div>

        <div className="footer-column">
          <h2>Jelajahi</h2>
          {navigation.map((item) => (
            <Link to={item.to} key={item.to}>{item.label}</Link>
          ))}
        </div>

        {tautan.length > 0 && (
          <div className="footer-column">
            <h2>Tautan terkait</h2>
            {tautan.map((item) => (
              <a href={item.url} key={item.id || item.url} target="_blank" rel="noreferrer">
                {item.nama}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner content-width">
          <span>© {new Date().getFullYear()} SMP Muhammadiyah 1 Simpon</span>
          <span className="footer-disclaimer">
            Website ini merupakan proyek informasi dan bukan website resmi sekolah.
          </span>
        </div>
      </div>
    </footer>
  )
}
