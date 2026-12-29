import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';
import MediaImage from '../components/MediaImage';

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Profil Sekolah — SMP Muhammadiyah 1 Simpon';
    Promise.resolve().then(async () => {
      try {
        setProfil(await apiFetch('/profil/'));
      } catch {
        setError('Gagal memuat profil sekolah. Pastikan backend API sedang berjalan.');
      } finally {
        setLoading(false);
      }
    });
  }, []);

  if (loading) return <main style={styles.container}><p>Memuat profil...</p></main>;
  if (error) return <main style={styles.container}><p style={styles.error}>{error}</p></main>;
  if (!profil) return null;

  const misi = String(profil.misi || '').split('\n').filter(Boolean);

  return (
    <main style={styles.container}>
      <h1 style={{ color: '#3b4194', marginBottom: '1rem' }}>Profil Sekolah</h1>
      <MediaImage
        src={profil.hero_gambar}
        alt={profil.nama}
        loading="eager"
        style={styles.hero}
      />
      <section style={styles.card}>
        <h2 style={styles.heading}>{profil.nama}</h2>
        {profil.tentang && <p style={styles.text}>{profil.tentang}</p>}
      </section>
      <section style={styles.card}>
        <h2 style={styles.heading}>Sejarah Singkat</h2>
        <p style={styles.text}>{profil.sejarah || '-'}</p>
      </section>
      <div style={styles.grid}>
        <section style={styles.card}>
          <h2 style={styles.heading}>Visi</h2>
          <p style={styles.text}>{profil.visi || '-'}</p>
        </section>
        <section style={styles.card}>
          <h2 style={styles.heading}>Misi</h2>
          {misi.length ? (
            <ul style={{ color: '#444', lineHeight: 1.7, paddingLeft: '1.2rem' }}>
              {misi.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : <p style={styles.text}>-</p>}
        </section>
      </div>
      <div style={styles.statsGrid}>
        {[1, 2, 3].map((number) => (
          <div key={number} style={styles.statBox}>
            <h3 style={styles.statNum}>{profil[`angka_${number}_nilai`]}</h3>
            <p style={styles.statLabel}>{profil[`angka_${number}_label`]}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 1000, margin: '0 auto', padding: '2.5rem 1rem' },
  card: { background: '#f2f1ff', padding: '1.5rem', borderRadius: 10, marginBottom: '1.5rem' },
  heading: { color: '#3b4194', marginTop: 0, marginBottom: '0.5rem' },
  text: { color: '#444', lineHeight: 1.6, margin: 0 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '0.5rem' },
  statBox: { background: '#3b4194', color: '#fff', padding: '1.5rem', borderRadius: 10, textAlign: 'center' },
  statNum: { margin: 0, fontSize: '2rem' },
  statLabel: { margin: '0.3rem 0 0', opacity: 0.9 },
  hero: { width: '100%', maxHeight: 380, objectFit: 'cover', borderRadius: 10, marginBottom: '1.5rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8 },
};
