import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1rem' }}>
      <section style={{ textAlign: 'center', padding: '3rem 1.5rem', background: '#f4f9f7', borderRadius: 12 }}>
        <h1 style={{ color: '#0f4c3a', marginBottom: '0.75rem', lineHeight: 1.3 }}>
          Selamat Datang di SMP Muhammadiyah 1 Simpon
        </h1>
        <p style={{ color: '#444', maxWidth: 650, margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
          Mewujudkan generasi berakhlak mulia, cerdas, dan berprestasi berbasis nilai-nilai Islam.
        </p>
        <Link
          to="/profil"
          style={{ display: 'inline-block', padding: '0.75rem 1.5rem', background: '#0f4c3a', color: '#fff', textDecoration: 'none', borderRadius: 8 }}
        >
          Lihat Profil Sekolah
        </Link>
      </section>
    </main>
  );
}