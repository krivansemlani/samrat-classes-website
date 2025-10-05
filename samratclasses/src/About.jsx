export default function About() {
  return (
    <section id="about" className="container" style={{ width: '100%', maxWidth: 'none', padding: '2.5em 0', background: 'transparent' }}>
      <div style={{
        width: '98vw',
        margin: '0 1vw',
        background: '#fff',
        borderRadius: 24,
        boxShadow: '0 4px 32px 0 rgba(185,28,28,0.10)',
        padding: '2.5em 2em',
        border: '1.5px solid #f3f3f3',
        fontSize: '1.13em',
        color: '#333',
        lineHeight: 1.8,
        boxSizing: 'border-box',
        fontFamily: 'Playfair Display, serif',
        letterSpacing: '0.02em',
      }}>
        <h2 style={{ color: '#B91C1C', fontWeight: 900, marginBottom: 18, fontFamily: 'Playfair Display, serif', letterSpacing: '0.03em' }}>About Samrat Classes</h2>
        <div style={{ marginBottom: 18, fontWeight: 600 }}>
          <span style={{ fontWeight: 700, color: '#B91C1C', fontSize: '1.12em', fontFamily: 'Arial, serif' }}>Founded in 1993 by <span style={{ color: '#16a34a' }}>Sushil Sir</span></span>, Samrat Classes is one of Mumbai's oldest and most trusted brands in education.
        </div>
        <p style={{ marginBottom: 18 }}>
          Our legacy is built on results: thousands of students have scored 100s and achieved their dreams with us. But what truly sets us apart isn't just the numbers—it's our unwavering passion for teaching and our belief that every child deserves to succeed.
        </p>
        <p style={{ marginBottom: 18 }}>
          <span style={{ color: '#B91C1C', fontWeight: 700 }}>Sushil Sir</span> has inspired and taught students not just in Mumbai, but across the globe—including Belgium and Dubai. He has also mentored top achievers from leading Goregaon schools such as <span style={{ color: '#16a34a' }}>DG Khetan</span> and <span style={{ color: '#16a34a' }}>Witty International School</span>, helping them reach their highest academic potential.
        </p>
        <blockquote style={{ borderLeft: '4px solid #B91C1C', paddingLeft: 18, color: '#B91C1C', fontStyle: 'italic', margin: '1.5em 0', background: '#f9f9f9', fontSize: '1.07em', fontFamily: 'Playfair Display, serif', letterSpacing: '0.02em' }}>
          We are not just a coaching class. We are a family of passionate educators and an exceptional management team, united by a single promise:
        </blockquote>
        <div style={{ fontWeight: 900, color: '#16a34a', fontSize: '1.08em', marginBottom: 18, fontFamily: 'Playfair Display, serif' }}>
          No fluff. No shortcuts. Just honest, powerful education—delivered with heart.
        </div>
        <div style={{ color: '#B91C1C', fontWeight: 700, fontSize: '1.05em', fontFamily: 'Playfair Display, serif' }}>
          Samrat Classes is your one-stop solution for academic excellence.
        </div>
      </div>
    </section>
  );
} 