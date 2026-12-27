export default function Kontak() {
  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: '2.5rem 1rem' }}>
      <h1 style={{ color: '#0f4c3a', marginBottom: '1rem' }}>Kontak Resmi</h1>
      <section style={styles.card}>
        <p style={styles.item}><strong>Alamat:</strong> Jl. Simpon, Surakarta, Jawa Tengah</p>
        <p style={styles.item}><strong>Email:</strong> info@salsabila.my.id</p>
        <p style={styles.item}><strong>Telepon:</strong> (0271) 123456</p>
        <p style={styles.item}><strong>Jam Layanan:</strong> Senin – Sabtu, 07.00 – 14.00 WIB</p>
      </section>
    </main>
  );
}

const styles = {
  card: { background: '#f4f9f7', padding: '1.5rem', borderRadius: 10, lineHeight: 1.8 },
  item: { margin: '0.4rem 0', color: '#333' },
};