import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          SMP Muhammadiyah 1 Simpon
        </Link>
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Beranda</Link>
          <Link to="/profil" style={styles.link}>Profil</Link>
          <Link to="/berita" style={styles.link}>Berita</Link>
          <Link to="/kontak" style={styles.link}>Kontak</Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: { background: '#0f4c3a', color: '#fff', padding: '1rem 0' },
  container: { maxWidth: 1100, margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' },
  nav: { display: 'flex', gap: '1.2rem' },
  link: { color: '#e6f4ea', textDecoration: 'none', fontSize: '0.95rem' },
};