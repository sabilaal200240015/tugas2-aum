import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import NotFound from './NotFound';
import MediaImage from '../components/MediaImage';

export default function LayananDetail() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.resolve().then(() => {
      setLoading(true);
      setNotFound(false);
      setError('');
      apiFetch(`/layanan/${slug}/`)
        .then((data) => {
          setItem(data);
          document.title = `${data.nama} — SMP Muhammadiyah 1 Simpon`;
        })
        .catch((err) => {
          if (err.status === 404) setNotFound(true);
          else setError('Gagal memuat detail layanan.');
        })
        .finally(() => setLoading(false));
    });
  }, [slug]);

  if (loading) return <main style={styles.container}><p>Memuat detail layanan...</p></main>;
  if (notFound) return <NotFound />;
  if (error) return <main style={styles.container}><p style={styles.error}>{error}</p></main>;

  return (
    <main style={styles.container}>
      <Link to="/layanan" style={styles.back}>← Kembali ke Layanan</Link>
      <h1 style={styles.heading}>{item.nama}</h1>
      <MediaImage src={item.gambar} alt={item.nama} style={styles.img} />
      <p style={styles.ringkasan}>{item.ringkasan}</p>
      <div style={styles.deskripsi}>{item.deskripsi}</div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 850, margin: '2rem auto', padding: '0 1rem' },
  back: { color: '#3b4194', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block', marginBottom: '1rem' },
  heading: { color: '#3b4194', margin: '0.5rem 0 1rem' },
  img: {
    display: 'block',
    width: '100%',
    maxWidth: 560,
    aspectRatio: '3 / 4',
    objectFit: 'cover',
    objectPosition: 'center top',
    borderRadius: 10,
    margin: '0 auto 1.2rem',
  },
  ringkasan: { fontSize: '1.05rem', fontWeight: '500', color: '#1f2937', lineHeight: 1.6 },
  deskripsi: { fontSize: '0.98rem', color: '#374151', lineHeight: 1.7, whiteSpace: 'pre-line', marginTop: '1rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8 },
};