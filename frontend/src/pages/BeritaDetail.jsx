import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiFetch } from '../services/api';
import NotFound from './NotFound';
import MediaImage from '../components/MediaImage';

export default function BeritaDetail() {
  const { slug } = useParams();
  const [berita, setBerita] = useState(null);
  const [lainnya, setLainnya] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.resolve().then(() => {
      setLoading(true);
      setNotFound(false);
      setError('');
      apiFetch(`/berita/${slug}/`)
        .then((data) => {
          setBerita(data);
          document.title = `${data.judul} — SMP Muhammadiyah 1 Simpon`;
          return apiFetch('/berita/');
        })
        .then((listData) => {
          const list = Array.isArray(listData) ? listData : listData.results || [];
          setLainnya(list.filter((b) => b.slug !== slug).slice(0, 3));
        })
        .catch((err) => {
          if (err.status === 404) setNotFound(true);
          else setError('Gagal memuat berita.');
        })
        .finally(() => setLoading(false));
    });
  }, [slug]);

  if (loading) return <main style={styles.container}><p>Memuat berita...</p></main>;
  if (notFound) return <NotFound />;
  if (error) return <main style={styles.container}><p style={styles.error}>{error}</p></main>;

  return (
    <main style={styles.container}>
      <Link to="/berita" style={styles.back}>← Kembali ke Berita</Link>
      <h1 style={styles.heading}>{berita.judul}</h1>
      <p style={styles.date}>{berita.tanggal_terbit}</p>
      <MediaImage
        src={berita.gambar_sampul}
        alt={berita.judul}
        style={styles.img}
      />
      <div style={styles.content}>{berita.isi}</div>

      {lainnya.length > 0 && (
        <section style={styles.related}>
          <h2 style={styles.subHeading}>Berita Lainnya</h2>
          <ul style={styles.list}>
            {lainnya.map((item) => (
              <li key={item.slug} style={styles.listItem}>
                <Link to={`/berita/${item.slug}`} style={styles.link}>
                  {item.judul}
                </Link>
                <span style={styles.smallDate}> — {item.tanggal_terbit}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

const styles = {
  container: { maxWidth: 850, margin: '2rem auto', padding: '0 1rem' },
  back: { color: '#3b4194', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block', marginBottom: '1rem' },
  heading: { color: '#3b4194', margin: '0.3rem 0' },
  date: { color: '#6b7280', fontSize: '0.9rem', marginBottom: '1rem' },
  img: { width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: 10, marginBottom: '1.2rem' },
  content: { fontSize: '1rem', lineHeight: 1.75, color: '#1f2937', whiteSpace: 'pre-line' },
  related: { marginTop: '3rem', borderTop: '1px solid #d1e7dd', paddingTop: '1.5rem' },
  subHeading: { color: '#3b4194', fontSize: '1.2rem', marginBottom: '0.8rem' },
  list: { paddingLeft: '1.2rem' },
  listItem: { marginBottom: '0.5rem' },
  link: { color: '#3b4194', fontWeight: '500', textDecoration: 'none' },
  smallDate: { color: '#6b7280', fontSize: '0.85rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8 },
};