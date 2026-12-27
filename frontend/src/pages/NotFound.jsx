import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 Halaman Tidak Ditemukan — SMP Muhammadiyah 1 Simpon';
  }, []);

  return (
    <main style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '4rem', color: '#3b4194', margin: 0 }}>404</h1>
      <p style={{ fontSize: '1.2rem', color: '#374151', margin: '0.5rem 0 1.5rem' }}>
        Halaman yang kamu cari tidak ditemukan.
      </p>
      <Link
        to="/"
        style={{
          background: '#3b4194',
          color: '#fff',
          padding: '0.7rem 1.5rem',
          borderRadius: 8,
          textDecoration: 'none',
          fontWeight: 'bold',
        }}
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}