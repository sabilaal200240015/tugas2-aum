import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          SMP Muhammadiyah 1 Simpon
        </Link>
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Beranda</Link>
          <Link to="/profil" style={styles.link}>Profil</Link>
          <Link to="/layanan" style={styles.link}>Layanan</Link>
          <Link to="/berita" style={styles.link}>Berita</Link>
          <Link to="/agenda" style={styles.link}>Agenda</Link>
          <Link to="/kontak" style={styles.link}>Kontak</Link>
          <Link to="/masuk" style={styles.loginBtn}>Masuk</Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: { background: '#0f4c3a', padding: '0.9rem 1rem', color: '#fff' },
  container: {
    maxWidth: 1100,
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.8rem',
  },
  brand: { color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' },
  links: { display: 'flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap' },
  link: { color: '#e6f4ea', textDecoration: 'none', fontSize: '0.95rem' },
  loginBtn: {
    background: '#fff',
    color: '#0f4c3a',
    padding: '0.35rem 0.9rem',
    borderRadius: 6,
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
};