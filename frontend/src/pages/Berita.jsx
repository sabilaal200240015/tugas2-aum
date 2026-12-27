const beritaList = [
  {
    id: 1,
    judul: 'Pembukaan Penerimaan Peserta Didik Baru (PPDB) 2026/2027',
    tanggal: '20 Desember 2026',
    ringkasan: 'Pendaftaran siswa baru gelombang pertama telah dibuka secara daring maupun luring di sekolah.',
  },
  {
    id: 2,
    judul: 'Siswa SMP Muhammadiyah 1 Simpon Raih Juara Lomba Sains',
    tanggal: '12 Desember 2026',
    ringkasan: 'Selamat kepada tim sains yang berhasil membawa pulang medali emas di tingkat kota.',
  },
];

export default function Berita() {
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: '2.5rem 1rem' }}>
      <h1 style={{ color: '#0f4c3a', marginBottom: '1.5rem' }}>Berita & Pengumuman</h1>
      <div style={{ display: 'grid', gap: '1.2rem' }}>
        {beritaList.map((item) => (
          <article key={item.id} style={styles.card}>
            <span style={styles.date}>{item.tanggal}</span>
            <h2 style={styles.title}>{item.judul}</h2>
            <p style={styles.text}>{item.ringkasan}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

const styles = {
  card: { background: '#fff', border: '1px solid #d9e6e0', padding: '1.5rem', borderRadius: 10 },
  date: { fontSize: '0.85rem', color: '#0f4c3a', fontWeight: 'bold' },
  title: { margin: '0.4rem 0 0.6rem', color: '#222', fontSize: '1.25rem' },
  text: { margin: 0, color: '#555', lineHeight: 1.6 },
};