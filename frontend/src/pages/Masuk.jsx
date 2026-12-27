import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../services/api';

export default function Masuk() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Masuk Pengurus — SMP Muhammadiyah 1 Simpon';
    if (localStorage.getItem('access_token')) {
      navigate('/kelola', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch('/auth/token/', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      if (data.access) {
        localStorage.setItem('access_token', data.access);
      } else if (data.token) {
        localStorage.setItem('access_token', data.token);
      }
      if (data.refresh) {
        localStorage.setItem('refresh_token', data.refresh);
      }
      navigate('/kelola', { replace: true });
    } catch (err) {
      setError(err.data?.detail || 'Username atau password salah. Pastikan akun memiliki akses staf.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Login Pengurus</h1>
        <p style={styles.sub}>Masuk untuk mengelola berita dan pesan masuk.</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={styles.input}
              placeholder="Masukkan username staf"
            />
          </label>

          <label style={styles.label}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
              placeholder="Masukkan password"
            />
          </label>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 440, margin: '4rem auto', padding: '0 1rem' },
  card: { border: '1px solid #d1e7dd', borderRadius: 12, padding: '2rem', background: '#fff' },
  heading: { color: '#0f4c3a', margin: '0 0 0.3rem', fontSize: '1.6rem' },
  sub: { color: '#6b7280', fontSize: '0.92rem', marginBottom: '1.5rem' },
  error: { color: '#b91c1c', background: '#fee2e2', padding: '0.7rem', borderRadius: 8, fontSize: '0.9rem', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  label: { display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.92rem', fontWeight: '500', color: '#1f2937' },
  input: { padding: '0.65rem 0.8rem', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.95rem' },
  button: { background: '#0f4c3a', color: '#fff', border: 'none', padding: '0.75rem', borderRadius: 8, fontWeight: 'bold', fontSize: '0.95rem', cursor: 'pointer', marginTop: '0.5rem' },
};