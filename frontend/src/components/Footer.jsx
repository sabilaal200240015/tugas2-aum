export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.text}>
          © 2026 SMP Muhammadiyah 1 Simpon. All rights reserved.
        </p>
        <p style={styles.subtext}>
          Mewujudkan generasi berakhlak mulia, cerdas, dan berprestasi.
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#0f4c3a',
    color: '#e6f4ea',
    padding: '1.5rem 1rem',
    marginTop: '3rem',
    textAlign: 'center',
  },
  container: {
    maxWidth: 1100,
    margin: '0 auto',
  },
  text: {
    margin: 0,
    fontWeight: 'bold',
    fontSize: '0.95rem',
  },
  subtext: {
    margin: '0.4rem 0 0',
    fontSize: '0.85rem',
    opacity: 0.85,
  },
};