export default function Profil() {
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: '2.5rem 1rem' }}>
      <h1 style={{ color: '#3b4194', marginBottom: '1rem' }}>Profil Sekolah</h1>

      <section style={styles.card}>
        <h2 style={styles.heading}>Sejarah Singkat</h2>
        <p style={styles.text}>
          SMP Muhammadiyah 1 Simpon merupakan Amal Usaha Muhammadiyah (AUM) di bidang pendidikan yang berkomitmen mencetak generasi Islami yang unggul dalam ilmu pengetahuan dan teknologi.
        </p>
      </section>

      <div style={styles.grid}>
        <section style={styles.card}>
          <h2 style={styles.heading}>Visi</h2>
          <p style={styles.text}>
            Terwujudnya peserta didik yang beriman, bertakwa, berakhlak mulia, cerdas, terampil, dan berprestasi.
          </p>
        </section>

        <section style={styles.card}>
          <h2 style={styles.heading}>Misi</h2>
          <ul style={{ color: '#444', lineHeight: 1.7, paddingLeft: '1.2rem' }}>
            <li>Menanamkan nilai-nilai keislaman dan kemuhammadiyahan.</li>
            <li>Menyelenggarakan pembelajaran yang aktif, inovatif, dan menyenangkan.</li>
            <li>Mengembangkan potensi akademik maupun non-akademik siswa.</li>
          </ul>
        </section>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statBox}>
          <h3 style={styles.statNum}>500+</h3>
          <p style={styles.statLabel}>Siswa Aktif</p>
        </div>
        <div style={styles.statBox}>
          <h3 style={styles.statNum}>35+</h3>
          <p style={styles.statLabel}>Guru & Tendik</p>
        </div>
        <div style={styles.statBox}>
          <h3 style={styles.statNum}>A</h3>
          <p style={styles.statLabel}>Akreditasi</p>
        </div>
      </div>
    </main>
  );
}

const styles = {
  card: { background: '#f4f9f7', padding: '1.5rem', borderRadius: 10, marginBottom: '1.5rem' },
  heading: { color: '#3b4194', marginTop: 0, marginBottom: '0.5rem' },
  text: { color: '#444', lineHeight: 1.6, margin: 0 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '0.5rem' },
  statBox: { background: '#3b4194', color: '#fff', padding: '1.5rem', borderRadius: 10, textAlign: 'center' },
  statNum: { margin: 0, fontSize: '2rem' },
  statLabel: { margin: '0.3rem 0 0', opacity: 0.9 },
};