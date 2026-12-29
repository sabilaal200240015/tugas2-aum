import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import MediaImage from '../components/MediaImage';

export default function Layanan() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Layanan & Program — SMP Muhammadiyah 1 Simpon';
    apiFetch('/layanan/')
      .then((data) => setItems(Array.isArray(data) ? data : data.results || []))
      .catch(() => setError('Gagal memuat data layanan. Pastikan backend API sedang berjalan.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Layanan &amp; Program</h1>
      {loading && <p>Memuat layanan...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {!loading && !error && items.length === 0 && <p>Belum ada data layanan.</p>}

      <div style={styles.grid}>
        {items.map((item) => (
          <div key={item.slug || item.id} style={styles.card}>
            <MediaImage src={item.gambar} alt={item.nama} style={styles.img} />
            <div style={styles.body}>
              <h2 style={styles.title}>{item.nama}</h2>
              <p style={styles.text}>{item.ringkasan}</p>
              <Link to={`/layanan/${item.slug}`} style={styles.link}>
                Lihat detail →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 1100, margin: '2rem auto', padding: '0 1rem' },
  heading: { color: '#3b4194', marginBottom: '1.5rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' },
  card: { border: '1px solid #d1e7dd', borderRadius: 10, overflow: 'hidden', background: '#fff' },
  img: { display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'cover' },
  body: { padding: '1rem' },
  title: { margin: '0 0 0.5rem', fontSize: '1.15rem', color: '#3b4194' },
  text: { margin: '0 0 1rem', fontSize: '0.92rem', color: '#374151', lineHeight: 1.5 },
  link: { color: '#3b4194', fontWeight: 'bold', textDecoration: 'none', fontSize: '0.9rem' },
};