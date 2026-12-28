import { useEffect, useState } from 'react'
import { apiFetch } from '../services/api'

export default function Pengurus() {
  const [pengurus, setPengurus] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Pengurus — SMP Muhammadiyah 1 Simpon'
    apiFetch('/pengurus/')
      .then((data) => setPengurus(Array.isArray(data) ? data : data.results || []))
      .catch(() => setError('Data pengurus belum dapat dimuat. Silakan coba lagi nanti.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="people-page">
      <div className="people-hero">
        <div className="people-hero-inner">
          <p className="section-kicker">Mengenal keluarga Simpon</p>
          <h1>Para penggerak <span>pendidikan.</span></h1>
          <p>
            Kenali para pengurus dan pendidik yang mendampingi perjalanan
            belajar siswa SMP Muhammadiyah 1 Simpon.
          </p>
        </div>
      </div>

      <section className="people-section">
        <div className="people-section-heading">
          <div>
            <p className="section-kicker">Tim sekolah</p>
            <h2>Pengurus sekolah</h2>
          </div>
          {!loading && !error && (
            <span className="people-count">
              {pengurus.length} pengurus
            </span>
          )}
        </div>

        {loading && (
          <p className="people-state" role="status">Memuat data pengurus...</p>
        )}

        {error && (
          <p className="people-state people-error" role="alert">{error}</p>
        )}

        {!loading && !error && pengurus.length === 0 && (
          <div className="people-empty">
            <span aria-hidden="true">✦</span>
            <h3>Data pengurus belum tersedia</h3>
            <p>Informasi pengurus sekolah akan ditampilkan di halaman ini.</p>
          </div>
        )}

        {!loading && !error && pengurus.length > 0 && (
          <div className="people-grid">
            {pengurus.map((person) => {
              const initials = person.nama
                ?.trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join('')
                .toUpperCase()

              return (
                <article className="person-card" key={person.id}>
                  <div className="person-portrait">
                    {person.foto ? (
                      <img src={person.foto} alt={`Foto ${person.nama}`} loading="lazy" />
                    ) : (
                      <span className="person-initials" aria-hidden="true">
                        {initials || '?'}
                      </span>
                    )}
                  </div>
                  <div className="person-details">
                    {person.periode && (
                      <span className="person-period">Periode {person.periode}</span>
                    )}
                    <h3>{person.nama}</h3>
                    <p>{person.jabatan}</p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
