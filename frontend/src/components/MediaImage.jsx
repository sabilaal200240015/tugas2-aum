import { useState } from 'react'

export default function MediaImage({ src, alt, style, loading = 'lazy' }) {
  const [failedSource, setFailedSource] = useState(null)

  if (!src || failedSource === src) {
    return (
      <div
        role="img"
        aria-label={`${alt || 'Gambar'} belum tersedia`}
        style={{ ...styles.fallback, ...style }}
      >
        <img src="/logo-smp-muhammadiyah-1-simpon.png" alt="" style={styles.logo} />
        <span>Gambar belum tersedia</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      style={style}
      onError={() => setFailedSource(src)}
    />
  )
}

const styles = {
  fallback: {
    boxSizing: 'border-box',
    width: '100%',
    minHeight: 170,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.65rem',
    padding: '1.5rem',
    color: '#3b4194',
    background: 'linear-gradient(135deg, #f2f1ff, #f3f5fb)',
    fontSize: '0.9rem',
    fontWeight: 600,
    textAlign: 'center',
  },
  logo: {
    width: 64,
    height: 64,
    objectFit: 'contain',
  },
}
