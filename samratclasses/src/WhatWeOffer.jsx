import './WhatWeOffer.css';
import academicBg from './assets/academic-bg.jpg';

export default function WhatWeOffer() {
  // SVG icons from open source (simple, inline for now)
  const subjects = [
    { name: 'Maths', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="32" textAnchor="middle" fontSize="36" fill="#B91C1C" fontWeight="bold">∑</text></svg> },
    { name: 'Chemistry', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><circle cx="24" cy="24" r="12" fill="#B91C1C" opacity="0.15"/><path d="M24 14v12l8 8" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/></svg> },
    { name: 'Biology', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><ellipse cx="24" cy="24" rx="10" ry="16" stroke="#B91C1C" strokeWidth="3"/><circle cx="24" cy="24" r="3" fill="#B91C1C"/></svg> },
    { name: 'Physics', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><circle cx="24" cy="24" r="10" stroke="#B91C1C" strokeWidth="3"/><path d="M24 14v20M14 24h20" stroke="#B91C1C" strokeWidth="3"/></svg> },
    { name: 'Economics', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><path d="M14 34l8-12 6 8 6-10" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/><circle cx="14" cy="34" r="2" fill="#B91C1C"/><circle cx="22" cy="22" r="2" fill="#B91C1C"/><circle cx="28" cy="30" r="2" fill="#B91C1C"/><circle cx="34" cy="20" r="2" fill="#B91C1C"/></svg> },
    { name: 'Business Studies', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><rect x="16" y="16" width="16" height="16" rx="3" stroke="#B91C1C" strokeWidth="3"/><path d="M16 24h16" stroke="#B91C1C" strokeWidth="3"/></svg> },
    { name: 'Hindi', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="32" textAnchor="middle" fontSize="30" fill="#B91C1C" fontWeight="bold">हिं</text></svg> },
    { name: 'English', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="32" textAnchor="middle" fontSize="28" fill="#B91C1C" fontWeight="bold">A</text></svg> },
    { name: 'Marathi', icon: <svg width="64" height="64" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="32" textAnchor="middle" fontSize="28" fill="#B91C1C" fontWeight="bold">म</text></svg> },
  ];

  return (
    <section
      className="container what-we-offer-section"
      style={{
        marginTop: 32,
        marginBottom: 32,
        backgroundImage: `url(${academicBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        borderRadius: 24,
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden',
        width: '100%',
        maxWidth: 1485,
        margin: '0 auto',
        paddingLeft: 24,
        paddingRight: 24,
        boxShadow: '0 4px 32px 0 rgba(185,28,28,0.10)',
        padding: '2.5em 2em',
        border: '1.5px solid #f3f3f3',
        fontSize: '1.13em',
        color: '#333',
        lineHeight: 1.8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <h2 style={{ color: '#B91C1C', marginBottom: 24 }}>What We Offer</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5em', justifyContent: 'center' }}>
        {subjects.map((subj) => (
          <div
            key={subj.name}
            className="subject-hover-glow"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 90, cursor: 'pointer' }}
          >
            <span style={{ display: 'inline-block' }}>{subj.icon}</span>
            <div style={{ marginTop: 8, fontWeight: 600, color: '#B91C1C', fontSize: '1.05em', textAlign: 'center' }}>{subj.name}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, color: '#444', fontWeight: 600, textAlign: 'center', fontSize: '1.13em', maxWidth: 600 }}>
        <span style={{ color: '#FFD700', fontWeight: 700 }}>IGCSE</span>, <span style={{ color: '#FFD700', fontWeight: 700 }}>ICSE</span>, <span style={{ color: '#FFD700', fontWeight: 700 }}>CBSE</span>, <span style={{ color: '#FFD700', fontWeight: 700 }}>ISC</span>, <span style={{ color: '#FFD700', fontWeight: 700 }}>A Levels</span>, <span style={{ color: '#FFD700', fontWeight: 700 }}>IBDP</span> — <span style={{ color: '#B91C1C', fontWeight: 700 }}>All Subjects. One Place.</span>
      </div>
      {/* Overlay for readability */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255,255,255,0.7)',
        zIndex: 2,
        pointerEvents: 'none',
      }} />
      {/* Simple glow on hover for subject icons */}
      <style>{`
        @media (max-width: 700px) {
          .what-we-offer-section {
            padding-left: 1em !important;
            padding-right: 1em !important;
            background-attachment: scroll !important;
          }
        }
        .what-we-offer-section > *:not(style):not(.background-overlay) {
          position: relative;
          z-index: 3;
        }
        .subject-hover-glow:hover span {
          box-shadow: 0 0 16px 0 #FFD700, 0 0 8px 0 #B91C1C;
          border-radius: 12px;
          transition: box-shadow 0.18s;
        }
      `}</style>
    </section>
  );
} 