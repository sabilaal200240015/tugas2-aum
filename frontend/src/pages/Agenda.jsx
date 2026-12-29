import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

export default function Agenda() {
  const [akanDatang, setAkanDatang] = useState([]);
  const [selesai, setSelesai] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Agenda — SMP Muhammadiyah 1 Simpon';
    Promise.all([
      apiFetch('/agenda/?waktu=akan-datang'),
      apiFetch('/agenda/?waktu=selesai'),
    ])
      .then(([resAkan, resSelesai]) => {
        setAkanDatang(Array.isArray(resAkan) ? resAkan : resAkan.results || []);
        setSelesai(Array.isArray(resSelesai) ? resSelesai : resSelesai.results || []);
      })
      .catch(() => setError('Gagal memuat data agenda.'))
      .finally(() => setLoading(false));
  }, []);

  const renderCard = (item) => (
    <div key={item.id} style={styles.card}>
      <h3 style={styles.title}>{item.nama_kegiatan}</h3>
      <p style={styles.meta}><strong>Waktu:</strong> {item.waktu_mulai}</p>
      <p style={styles.meta}><strong>Tempat:</strong> {item.tempat}</p>
      {item.keterangan && <p style={styles.text}>{item.keterangan}</p>}
    </div>
  );

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Agenda Kegiatan</h1>
      {loading && <p>Memuat agenda...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          <section style={styles.section}>
            <h2 style={styles.subHeading}>Akan Datang</h2>
            {akanDatang.length === 0 ? <p>Belum ada agenda mendatang.</p> : akanDatang.map(renderCard)}
          </section>

          <section style={styles.section}>
            <h2 style={styles.subHeading}>Sudah Terlaksana</h2>
            {selesai.length === 0 ? <p>Belum ada agenda yang selesai.</p> : selesai.map(renderCard)}
          </section>
        </>
      )}
    </main>
  );
}

const styles = {
  container: { maxWidth: 900, margin: '2rem auto', padding: '0 1rem' },
  heading: { color: '#3b4194', marginBottom: '1.5rem' },
  section: { marginBottom: '2.5rem' },
  subHeading: { color: '#3b4194', borderBottom: '2px solid #3b4194', paddingBottom: '0.4rem', marginBottom: '1rem' },
  card: { border: '1px solid #e5e7f0', borderRadius: 10, padding: '1rem 1.2rem', marginBottom: '1rem', background: '#fff' },
  title: { margin: '0 0 0.4rem', color: '#3b4194' },
  meta: { margin: '0.2rem 0', fontSize: '0.92rem', color: '#374151' },
  text: { margin: '0.5rem 0 0', fontSize: '0.92rem', color: '#4b5563' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8 },
};