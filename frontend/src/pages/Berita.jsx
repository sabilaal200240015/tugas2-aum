import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../services/api';

export default function Berita() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const page = searchParams.get('page') || '1';
  const search = searchParams.get('q') || '';

  useEffect(() => {
    document.title = 'Berita & Pengumuman — SMP Muhammadiyah 1 Simpon';
    Promise.resolve().then(async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({ page });
        if (search) params.set('search', search);
        const data = await apiFetch(`/berita/?${params.toString()}`);
        setItems(Array.isArray(data) ? data : data.results || []);
      } catch {
        setError('Gagal memuat berita. Pastikan backend API sedang berjalan.');
      } finally {
        setLoading(false);
      }
    });
  }, [page, search]);

  const searchBerita = (event) => {
    event.preventDefault();
    setSearchParams(query ? { page: '1', q: query } : { page: '1' });
  };

  const changePage = (nextPage) => {
    setSearchParams(search ? { page: String(nextPage), q: search } : { page: String(nextPage) });
  };

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: '2.5rem 1rem' }}>
      <h1 style={{ color: '#3b4194', marginBottom: '1.5rem' }}>Berita &amp; Pengumuman</h1>
      <form onSubmit={searchBerita} style={styles.search}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari berita..."
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Cari</button>
      </form>
      {loading && <p>Memuat berita...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {!loading && !error && items.length === 0 && <p>Belum ada berita yang cocok.</p>}
      <div style={{ display: 'grid', gap: '1.2rem' }}>
        {items.map((item) => (
          <article key={item.slug || item.id} style={styles.card}>
            <span style={styles.date}>{item.tanggal_terbit ? new Date(item.tanggal_terbit).toLocaleDateString('id-ID') : ''}</span>
            <h2 style={styles.title}>
              <Link to={`/berita/${item.slug}`} style={styles.link}>{item.judul}</Link>
            </h2>
            <p style={styles.text}>{item.ringkasan}</p>
          </article>
        ))}
      </div>
      <div style={styles.pagination}>
        <button type="button" disabled={Number(page) <= 1} onClick={() => changePage(Number(page) - 1)} style={styles.button}>Sebelumnya</button>
        <span>Halaman {page}</span>
        <button type="button" disabled={items.length < 6} onClick={() => changePage(Number(page) + 1)} style={styles.button}>Berikutnya</button>
      </div>
    </main>
  );
}

const styles = {
  card: { background: '#fff', border: '1px solid #d9e6e0', padding: '1.5rem', borderRadius: 10 },
  date: { fontSize: '0.85rem', color: '#3b4194', fontWeight: 'bold' },
  title: { margin: '0.4rem 0 0.6rem', color: '#222', fontSize: '1.25rem' },
  text: { margin: 0, color: '#555', lineHeight: 1.6 },
  link: { color: 'inherit', textDecoration: 'none' },
  search: { display: 'flex', gap: '0.5rem', marginBottom: '1.2rem' },
  input: { flex: 1, padding: '0.65rem', border: '1px solid #d9e6e0', borderRadius: 6 },
  button: { border: 0, borderRadius: 6, background: '#0f4c3a', color: '#fff', padding: '0.65rem 1rem', cursor: 'pointer' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' },
  error: { color: '#b91c1c' },
};
