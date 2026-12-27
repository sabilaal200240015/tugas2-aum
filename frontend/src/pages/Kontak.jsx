import { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';

const emptyForm = { nama: '', email: '', subjek: '', pesan: '' };

export default function Kontak() {
  const [profil, setProfil] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Kontak — SMP Muhammadiyah 1 Simpon';
    apiFetch('/profil/')
      .then((data) => setProfil(data))
      .catch(() => setProfil(null));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setStatus('');
    setSubmitting(true);

    try {
      await apiFetch('/pesan/', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus('success');
      setForm(emptyForm);
    } catch (err) {
      if (err.status === 400 && err.data) {
        setErrors(err.data);
      } else if (err.status === 429) {
        setErrors({ non_field_errors: ['Terlalu banyak pesan dikirim. Silakan coba lagi nanti.'] });
      } else {
        setErrors({ non_field_errors: ['Gagal mengirim pesan. Pastikan backend API aktif.'] });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Hubungi Kami</h1>

      <div style={styles.grid}>
        {/* Info Kontak */}
        <section style={styles.card}>
          <h2 style={styles.subHeading}>Informasi Sekretariat</h2>
          <p style={styles.info}>
            <strong>Alamat:</strong> {profil?.alamat || 'Jl. Simpon, Surakarta, Jawa Tengah'}
          </p>
          <p style={styles.info}>
            <strong>Email:</strong> {profil?.email || 'info@salsabila.my.id'}
          </p>
          <p style={styles.info}>
            <strong>Telepon:</strong> {profil?.telepon || '(0271) 123456'}
          </p>
          <p style={styles.info}>
            <strong>Jam Layanan:</strong> {profil?.jam_layanan || 'Senin – Sabtu, 07.00 – 14.00 WIB'}
          </p>
        </section>

        {/* Formulir Kirim Pesan */}
        <section style={styles.card}>
          <h2 style={styles.subHeading}>Kirim Pesan</h2>

          {status === 'success' && (
            <p style={styles.success}>Pesan Anda berhasil dikirim! Terima kasih telah menghubungi kami.</p>
          )}
          {errors.non_field_errors && (
            <p style={styles.errorBox}>{errors.non_field_errors.join(' ')}</p>
          )}

          <form onSubmit={handleSubmit} style={styles.form} noValidate>
            <label style={styles.label}>
              Nama Lengkap
              <input
                type="text"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                style={styles.input}
                placeholder="Masukkan nama Anda"
              />
              {errors.nama && <span style={styles.fieldError}>{errors.nama.join(' ')}</span>}
            </label>

            <label style={styles.label}>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={styles.input}
                placeholder="nama@email.com"
              />
              {errors.email && <span style={styles.fieldError}>{errors.email.join(' ')}</span>}
            </label>

            <label style={styles.label}>
              Subjek
              <input
                type="text"
                value={form.subjek}
                onChange={(e) => setForm({ ...form, subjek: e.target.value })}
                style={styles.input}
                placeholder="Perihal pesan"
              />
              {errors.subjek && <span style={styles.fieldError}>{errors.subjek.join(' ')}</span>}
            </label>

            <label style={styles.label}>
              Pesan
              <textarea
                rows={4}
                value={form.pesan}
                onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                style={styles.input}
                placeholder="Tulis pesan Anda (minimal 20 karakter)..."
              />
              {errors.pesan && <span style={styles.fieldError}>{errors.pesan.join(' ')}</span>}
            </label>

            <button type="submit" disabled={submitting} style={styles.button}>
              {submitting ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 1000, margin: '2rem auto', padding: '0 1rem' },
  heading: { color: '#0f4c3a', marginBottom: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' },
  card: { border: '1px solid #d1e7dd', borderRadius: 10, padding: '1.5rem', background: '#fff' },
  subHeading: { color: '#0f4c3a', margin: '0 0 1rem', fontSize: '1.2rem' },
  info: { margin: '0.6rem 0', fontSize: '0.95rem', color: '#374151', lineHeight: 1.5 },
  form: { display: 'flex', flexDirection: 'column', gap: '0.9rem' },
  label: { display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.9rem', fontWeight: '500', color: '#1f2937' },
  input: { padding: '0.6rem 0.8rem', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.92rem' },
  fieldError: { color: '#b91c1c', fontSize: '0.82rem' },
  errorBox: { color: '#b91c1c', background: '#fee2e2', padding: '0.7rem', borderRadius: 8, fontSize: '0.9rem', marginBottom: '0.8rem' },
  success: { color: '#065f46', background: '#d1fae5', padding: '0.7rem', borderRadius: 8, fontSize: '0.9rem', marginBottom: '0.8rem' },
  button: { background: '#0f4c3a', color: '#fff', border: 'none', padding: '0.7rem', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' },
};