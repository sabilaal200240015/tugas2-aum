import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const heroSlides = [
  { src: '/images/simpon-exhibition.jpeg', label: 'Siswa memamerkan karya Simpon' },
  { src: '/images/student-recycling.jpeg', label: 'Proyek daur ulang siswa' },
  { src: '/images/student-robotics.jpeg', label: 'Karya robotik siswa' },
  { src: '/images/school-campus.jpg', label: 'Lingkungan SMP Muhammadiyah 1 Simpon' },
]

const values = [
  {
    number: '01',
    title: 'Iman & akhlak',
    description: 'Menumbuhkan nilai keislaman dan kemuhammadiyahan dalam keseharian.',
  },
  {
    number: '02',
    title: 'Ilmu & kecakapan',
    description: 'Mendorong pembelajaran aktif agar siswa siap menghadapi masa depan.',
  },
  {
    number: '03',
    title: 'Potensi & prestasi',
    description: 'Mendukung setiap siswa untuk menemukan minat dan mengembangkan bakatnya.',
  },
]

const highlights = [
  { value: 'A', label: 'Akreditasi sekolah' },
  { value: '500+', label: 'Siswa aktif' },
  { value: '35+', label: 'Guru & tenaga kependidikan' },
]

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5500)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-slides" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <img
              className={`hero-slide${index === activeSlide ? ' is-active' : ''}`}
              src={slide.src}
              alt=""
              key={slide.src}
            />
          ))}
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span /> SMP Muhammadiyah 1 Simpon · Surakarta</p>
            <h1>Kualitas jadi Prioritas, <span>Prestasi Jadi Tradisi</span></h1>
            <p className="hero-description">
              Ruang belajar untuk membentuk generasi berakhlak mulia, cerdas,
              terampil, dan percaya diri dalam berkarya.
            </p>
            <div className="hero-actions">
              <Link to="/profil" className="button button-gold">
                Kenali sekolah <span aria-hidden="true">→</span>
              </Link>
              <Link to="/agenda" className="button button-outline">
                Lihat agenda
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-star" aria-hidden="true">✦</span>
              Pendidikan berlandaskan nilai Islam dan Kemuhammadiyahan
            </div>
          </div>

          <div className="hero-visual" aria-label="Logo SMP Muhammadiyah 1 Simpon">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-seal-card">
              <span className="seal-label">TERAKREDITASI</span>
              <img
                src="/logo-smp-muhammadiyah-1-simpon.png"
                alt="Logo SMP Muhammadiyah 1 Simpon Surakarta"
              />
              <div className="seal-caption">
                <strong>SMP Muhammadiyah 1</strong>
                <span>Surakarta</span>
              </div>
            </div>
            <div className="hero-accreditation">
              <span className="accreditation-star" aria-hidden="true">✦</span>
              <span><strong>Akreditasi A</strong><small>Unggul dalam pendidikan</small></span>
            </div>
            <span className="hero-spark spark-one" aria-hidden="true">✦</span>
            <span className="hero-spark spark-two" aria-hidden="true">✧</span>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="hero-bottom-inner">
            <span>Berkarakter Islami</span>
            <span className="bottom-divider" />
            <span>Berwawasan luas</span>
            <span className="bottom-divider" />
            <span>Siap meraih masa depan</span>
          </div>
        </div>
        <div className="hero-slide-controls" role="group" aria-label="Pilih foto latar">
          {heroSlides.map((slide, index) => (
            <button
              className={`hero-slide-control${index === activeSlide ? ' is-active' : ''}`}
              type="button"
              aria-label={`Tampilkan foto latar: ${slide.label}`}
              aria-pressed={index === activeSlide}
              key={slide.src}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="welcome-section content-width">
        <div className="section-heading">
          <p className="section-kicker">Tumbuh bersama Simpon</p>
          <h2>Pendidikan yang membentuk <span>pribadi utuh.</span></h2>
          <p>
            Kami percaya setiap anak memiliki potensi. Dengan lingkungan belajar
            yang mendukung, siswa didampingi untuk berkembang dalam ilmu,
            karakter, dan keterampilan.
          </p>
        </div>
        <div className="value-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span className="value-number">{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="school-facts">
        <div className="facts-inner content-width">
          <div className="facts-intro">
            <p className="section-kicker">Sekilas tentang kami</p>
            <h2>Belajar dengan tujuan. Bertumbuh dengan nilai.</h2>
            <p>
              Mengembangkan potensi akademik dan non-akademik dalam suasana
              sekolah yang mendorong siswa untuk terus belajar.
            </p>
            <Link to="/profil" className="text-link">
              Selengkapnya tentang sekolah <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="facts-grid">
            {highlights.map((item) => (
              <div className="fact-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="explore-section content-width">
        <div className="explore-heading">
          <div>
            <p className="section-kicker">Jelajahi Simpon</p>
            <h2>Temukan informasi sekolah</h2>
          </div>
          <Link to="/kontak" className="text-link">
            Hubungi kami <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="explore-grid">
          <Link to="/profil" className="explore-card">
            <span className="explore-icon" aria-hidden="true">01</span>
            <span className="explore-card-content">
              <strong>Profil sekolah</strong>
              <small>Kenali visi, misi, dan perjalanan sekolah.</small>
            </span>
            <span className="explore-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link to="/layanan" className="explore-card">
            <span className="explore-icon" aria-hidden="true">02</span>
            <span className="explore-card-content">
              <strong>Program & layanan</strong>
              <small>Lihat program yang mendukung belajar siswa.</small>
            </span>
            <span className="explore-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link to="/berita" className="explore-card">
            <span className="explore-icon" aria-hidden="true">03</span>
            <span className="explore-card-content">
              <strong>Berita sekolah</strong>
              <small>Ikuti kabar dan pengumuman terbaru.</small>
            </span>
            <span className="explore-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="contact-banner content-width">
        <div>
          <p className="section-kicker">Mari terhubung</p>
          <h2>Ingin tahu lebih banyak tentang Simpon?</h2>
          <p>Kami siap membantu menjawab pertanyaan Anda.</p>
        </div>
        <Link to="/kontak" className="button button-gold">
          Hubungi sekolah <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}
