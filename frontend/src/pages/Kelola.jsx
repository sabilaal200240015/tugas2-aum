import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../services/api';

const emptyForm = {
  judul: '',
  ringkasan: '',
  isi: '',
  tanggal_terbit: new Date().toISOString().slice(0, 10),
  status_terbit: 'draf',
  gambar_sampul: null,
};

export default function Kelola() {
  const navigate = useNavigate();
  const [beritaList, setBeritaList] = useState([]);
  const [pesanList, setPesanList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleLogout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/masuk', { replace: true });
  }, [navigate]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [resBerita, resPesan] = await Promise.all([
        apiFetch('/kelola/berita/'),
        apiFetch('/kelola/pesan/'),
      ]);
      setBeritaList(Array.isArray(resBerita) ? resBerita : resBerita.results || []);
      setPesanList(Array.isArray(resPesan) ? resPesan : resPesan.results || []);
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        handleLogout();
      } else {
        setError('Gagal memuat data dashboard. Pastikan backend API aktif.');
      }
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    document.title = 'Dashboard Pengurus — SMP Muhammadiyah 1 Simpon';
    if (!localStorage.getItem('access_token')) {
      navigate('/masuk', { replace: true });
      return;
    }
    Promise.resolve().then(loadData);
  }, [navigate, loadData]);

  const handleSubmitBerita = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    const fd = new FormData();
    fd.append('judul', form.judul);
    fd.append('ringkasan', form.ringkasan);
    fd.append('isi', form.isi);
    fd.append('tanggal_terbit', form.tanggal_terbit);
    fd.append('status_terbit', form.status_terbit);
    if (form.gambar_sampul) {
      fd.append('gambar_sampul', form.gambar_sampul);
    }

    try {
      if (editId) {
        await apiFetch(`/kelola/berita/${editId}/`, { method: 'PATCH', body: fd });
        setMessage('Berita berhasil diperbarui.');
      } else {
        await apiFetch('/kelola/berita/', { method: 'POST', body: fd });
        setMessage('Berita baru berhasil ditambahkan.');
      }
      setForm(emptyForm);
      setEditId(null);
      loadData();
    } catch (err) {
      setError(err.data?.detail || 'Gagal menyimpan berita. Periksa kembali isian form.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      judul: item.judul || '',
      ringkasan: item.ringkasan || '',
      isi: item.isi || '',
      tanggal_terbit: item.tanggal_terbit ? item.tanggal_terbit.slice(0, 10) : '',
      status_terbit: item.status_terbit || 'draf',
      gambar_sampul: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus berita ini?')) return;
    try {
      await apiFetch(`/kelola/berita/${id}/`, { method: 'DELETE' });
      setMessage('Berita berhasil dihapus.');
      loadData();
    } catch {
      setError('Gagal menghapus berita.');
    }
  };

  const handleTandaiDibaca = async (id) => {
    try {
      await apiFetch(`/kelola/pesan/${id}/`, {
        method: 'PATCH',
        body: JSON.stringify({ sudah_dibaca: true }),
      });
      loadData();
    } catch {
      setError('Gagal menandai pesan sudah dibaca.');
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.heading}>Dashboard Pengurus</h1>
        <button onClick={handleLogout} style={styles.logoutBtn}>Keluar</button>
      </div>

      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}

      {/* Form Tambah / Ubah Berita */}
      <section style={styles.card}>
        <h2 style={styles.subHeading}>{editId ? 'Ubah Berita' : 'Tambah Berita Baru'}</h2>
        <form onSubmit={handleSubmitBerita} style={styles.form}>
          <input
            type="text"
            placeholder="Judul Berita"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            required
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Ringkasan singkat"
            value={form.ringkasan}
            onChange={(e) => setForm({ ...form, ringkasan: e.target.value })}
            required
            style={styles.input}
          />
          <textarea
            placeholder="Isi berita lengkap..."
            value={form.isi}
            onChange={(e) => setForm({ ...form, isi: e.target.value })}
            required
            rows={4}
            style={styles.input}
          />
          <div style={styles.row}>
            <input
              type="date"
              value={form.tanggal_terbit}
              onChange={(e) => setForm({ ...form, tanggal_terbit: e.target.value })}
              required
              style={styles.input}
            />
            <select
              value={form.status_terbit}
              onChange={(e) => setForm({ ...form, status_terbit: e.target.value })}
              style={styles.input}
            >
              <option value="draf">Draf</option>
              <option value="terbit">Terbit</option>
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, gambar_sampul: e.target.files[0] || null })}
              style={styles.input}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" disabled={saving} style={styles.primaryBtn}>
              {saving ? 'Menyimpan...' : editId ? 'Simpan Perubahan' : 'Tambah Berita'}
            </button>
            {editId && (
              <button
                type="button"
                onClick={() => { setEditId(null); setForm(emptyForm); }}
                style={styles.secondaryBtn}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Tabel Berita */}
      <section style={styles.card}>
        <h2 style={styles.subHeading}>Daftar Berita (Termasuk Draf)</h2>
        {loading ? (
          <p>Memuat data...</p>
        ) : beritaList.length === 0 ? (
          <p>Belum ada berita.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Judul</th>
                  <th style={styles.th}>Tanggal</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {beritaList.map((item) => (
                  <tr key={item.id}>
                    <td style={styles.td}>{item.judul}</td>
                    <td style={styles.td}>{item.tanggal_terbit}</td>
                    <td style={styles.td}>
                      <span style={item.status_terbit === 'terbit' ? styles.badgeGreen : styles.badgeGray}>
                        {item.status_terbit}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <button onClick={() => handleEdit(item)} style={styles.smallBtn}>Ubah</button>{' '}
                      <button onClick={() => handleDelete(item.id)} style={styles.dangerBtn}>Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Daftar Pesan Masuk */}
      <section style={styles.card}>
        <h2 style={styles.subHeading}>Pesan Masuk</h2>
        {loading ? (
          <p>Memuat pesan...</p>
        ) : pesanList.length === 0 ? (
          <p>Belum ada pesan masuk.</p>
        ) : (
          pesanList.map((msg) => (
            <div key={msg.id} style={{ ...styles.msgBox, background: msg.sudah_dibaca ? '#f9fafb' : '#ecfdf5' }}>
              <div style={styles.msgHeader}>
                <strong>{msg.subjek}</strong>
                <span style={msg.sudah_dibaca ? styles.badgeGray : styles.badgeGreen}>
                  {msg.sudah_dibaca ? 'Sudah dibaca' : 'Belum dibaca'}
                </span>
              </div>
              <p style={styles.meta}>Dari: {msg.nama} ({msg.email})</p>
              <p style={styles.text}>{msg.pesan}</p>
              {!msg.sudah_dibaca && (
                <button onClick={() => handleTandaiDibaca(msg.id)} style={styles.smallBtn}>
                  Tandai Sudah Dibaca
                </button>
              )}
            </div>
          ))
        )}
      </section>
    </main>
  );
}

const styles = {
  container: { maxWidth: 1000, margin: '2rem auto', padding: '0 1rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  heading: { color: '#3b4194', margin: 0 },
  subHeading: { color: '#3b4194', margin: '0 0 1rem', fontSize: '1.2rem' },
  card: { border: '1px solid #d1e7dd', borderRadius: 10, padding: '1.5rem', marginBottom: '1.5rem', background: '#fff' },
  form: { display: 'flex', flexDirection: 'column', gap: '0.8rem' },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.8rem' },
  input: { padding: '0.6rem 0.8rem', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.92rem' },
  primaryBtn: { background: '#3b4194', color: '#fff', border: 'none', padding: '0.65rem 1.2rem', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' },
  secondaryBtn: { background: '#e5e7eb', color: '#1f2937', border: 'none', padding: '0.65rem 1.2rem', borderRadius: 8, cursor: 'pointer' },
  logoutBtn: { background: '#b91c1c', color: '#fff', border: 'none', padding: '0.55rem 1.1rem', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' },
  smallBtn: { background: '#3b4194', color: '#fff', border: 'none', padding: '0.35rem 0.7rem', borderRadius: 6, cursor: 'pointer', fontSize: '0.82rem' },
  dangerBtn: { background: '#dc2626', color: '#fff', border: 'none', padding: '0.35rem 0.7rem', borderRadius: 6, cursor: 'pointer', fontSize: '0.82rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.6rem', borderBottom: '2px solid #e5e7f0', color: '#3b4194' },
  td: { padding: '0.6rem', borderBottom: '1px solid #e5e7eb', fontSize: '0.9rem' },
  badgeGreen: { background: '#d1fae5', color: '#065f46', padding: '0.2rem 0.55rem', borderRadius: 999, fontSize: '0.78rem', fontWeight: 'bold' },
  badgeGray: { background: '#e5e7eb', color: '#374151', padding: '0.2rem 0.55rem', borderRadius: 999, fontSize: '0.78rem' },
  msgBox: { border: '1px solid #d1e7dd', borderRadius: 8, padding: '1rem', marginBottom: '0.8rem' },
  msgHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' },
  meta: { margin: '0.2rem 0', fontSize: '0.85rem', color: '#4b5563' },
  text: { margin: '0.5rem 0 0.8rem', fontSize: '0.92rem', color: '#1f2937' },
  success: { color: '#065f46', background: '#d1fae5', padding: '0.75rem', borderRadius: 8, marginBottom: '1rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.75rem', borderRadius: 8, marginBottom: '1rem' },
};