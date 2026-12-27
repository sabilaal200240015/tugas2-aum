import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

export default function Footer() {
  const [tautan, setTautan] = useState([]);

  useEffect(() => {
    apiFetch('/tautan/')
      .then((data) => setTautan(Array.isArray(data) ? data : data.results || []))
      .catch(() => setTautan([]));
  }, []);

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div>
            <p style={styles.title}>SMP Muhammadiyah 1 Simpon</p>
            <p style={styles.text}>Jl. Simpon, Surakarta, Jawa Tengah</p>
            <p style={styles.text}>Email: info@salsabila.my.id</p>
          </div>

          {tautan.length > 0 && (
            <div>
              <p style={styles.title}>Tautan Terkait</p>
              <ul style={styles.list}>
                {tautan.map((item) => (
                  <li key={item.id || item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.link}
                    >
                      {item.nama}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <hr style={styles.divider} />

        <p style={styles.disclaimer}>
          Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi SMP Muhammadiyah 1 Simpon.
        </p>
        <p style={styles.credit}>
          Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#0f4c3a',
    color: '#e6f4ea',
    padding: '2rem 1rem 1.5rem',
    marginTop: '3rem',
  },
  container: { maxWidth: 1100, margin: '0 auto' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    marginBottom: '1.2rem',
  },
  title: { margin: '0 0 0.5rem', fontWeight: 'bold', fontSize: '1rem' },
  text: { margin: '0.2rem 0', fontSize: '0.9rem', opacity: 0.9 },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  link: { color: '#cde8d5', textDecoration: 'none', fontSize: '0.9rem', lineHeight: 1.8 },
  divider: { border: 'none', borderTop: '1px solid rgba(255,255,255,0.2)', margin: '1rem 0' },
  disclaimer: { margin: '0.3rem 0', fontSize: '0.85rem', textAlign: 'center', fontWeight: '500' },
  credit: { margin: '0.3rem 0 0', fontSize: '0.78rem', textAlign: 'center', opacity: 0.8 },
};