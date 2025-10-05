import { useState, useEffect, useRef } from 'react'
import './index.css'
import logo from './assets/logo2.png';
import axios from 'axios';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import PublicHome from "./PublicHome";
import PostsPage from "./PostsPage";
import TestNavbar from './TestNavbar';


const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Posts', href: '/posts' },
  { label: 'Contact', href: '#contact', isContact: true },
];

const TESTIMONIALS_INITIAL = [
  { name: 'Aarav Sharma', quote: 'Samrat Classes helped my son achieve his dreams!', rating: 5 },
  { name: 'Priya Mehta', quote: 'The teachers are dedicated and supportive.', rating: 4 },
  { name: 'Rahul Verma', quote: 'Best coaching center for board exams!', rating: 5 },
];

const RESULTS = [
  { name: 'Isha Singh', score: '98.6%', year: 2024 },
  { name: 'Rohan Patel', score: '97.8%', year: 2024 },
  { name: 'Simran Kaur', score: '97.2%', year: 2024 },
  { name: 'Amit Joshi', score: '96.9%', year: 2024 },
];

function TopContactBar() {
  const barRef = useRef(null);
  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.opacity = 1;
      barRef.current.style.transform = 'translateY(0)';
    }
  }, []);
  return (
    <div
      ref={barRef}
      className="top-contact-bar"
      style={{
        width: '100%',
        background: '#B91C1C',
        color: '#fff',
        fontWeight: 600,
        fontSize: '0.92em',
        letterSpacing: '0.5px',
        padding: '0.18em 0',
        textAlign: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 100,
        opacity: 0,
        transform: 'translateY(-20px)',
        transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(.23,1.01,.32,1)',
        boxShadow: '0 2px 8px rgba(185,28,28,0.08)',
      }}
    >
      Contact Us Now! <a href="tel:+919820098207" style={{ color: '#FFD700', textDecoration: 'none', margin: '0 0.5em' }}>9820098207</a> / <a href="tel:+918369800781" style={{ color: '#FFD700', textDecoration: 'none', margin: '0 0.5em' }}>8369800781</a> | Vimal Apartments SV Road Goregoan West
    </div>
  );
}

function scrollToFooter(e) {
  e.preventDefault();
  const footer = document.querySelector('footer');
  if (footer) {
    footer.scrollIntoView({ behavior: 'smooth' });
  }
}

function Navbar() {
  return (
    <nav>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1em 0', marginTop: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75em' }}>
          <img src={logo} alt="Samrat Classes Logo" style={{ height: 40, width: 40, background: 'var(--brand-white)', objectFit: 'contain', boxShadow: '0 2px 8px rgba(185,28,28,0.08)' }} />
          <div style={{ position: 'relative', fontWeight: 800, fontSize: '1.5em', letterSpacing: '1px', color: 'var(--brand-red)', display: 'inline-block' }}>
            Samrat Classes
            <sup style={{ fontSize: '0.5em', position: 'absolute', top: 0, right: -24, color: '#B91C1C', fontWeight: 600 }}>TM</sup>
          </div>
        </div>
        <ul style={{ display: 'flex', gap: '2em', listStyle: 'none', margin: 0, padding: 0 }}>
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              {link.isContact ? (
                <a href="#contact" onClick={scrollToFooter}>{link.label}</a>
              ) : (
                <a href={link.href}>{link.label}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-gradient">
      <h1>Empowering Students for 23+ Years</h1>
      <p>Join the legacy of excellence in education.</p>
      <a href="#contact"><button>Join Now</button></a>
    </section>
  );
}

function StarRating({ rating }) {
  return (
    <span style={{ color: 'var(--brand-red)', fontWeight: 700 }}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: '', message: '', rating: 5 });
  const [visibleCount, setVisibleCount] = useState(3);

  // ✅ Fetch testimonials from Laravel backend
  useEffect(() => {
    axios.get('https://samratclasses.com/api/testimonials')
      .then(res => setTestimonials(res.data))
      .catch(err => console.error('Error fetching testimonials:', err));
  }, []);

  // ✅ Submit new testimonial to Laravel backend
  const handleSubmit = e => {
    e.preventDefault();
    if (form.name && form.message && form.rating) {
      axios.post('https://samratclasses.com/api/testimonials', form)
        .then(res => {
          setTestimonials(prev => [res.data, ...prev]);
          setForm({ name: '', message: '', rating: 5 });
        })
        .catch(err => console.error('Error submitting testimonial:', err));
    }
  };

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleLoadMore = () => setVisibleCount(c => c + 3);

  const sortedTestimonials = [...testimonials].sort((a, b) => b.rating - a.rating);

  return (
    <section id="testimonials" className="container">
      <h2>Testimonials <span>({testimonials.length})</span></h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2em', justifyContent: 'center' }}>
        {sortedTestimonials.slice(0, visibleCount).map((t, i) => (
          <div className="card" key={i} style={{ minWidth: 260, maxWidth: 320, flex: '1 1 260px' }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{t.name}</div>
            <div style={{ fontStyle: 'italic', marginBottom: 8 }}>&ldquo;{t.message}&rdquo;</div>
            <StarRating rating={t.rating} />
          </div>
        ))}
      </div>
      {visibleCount < sortedTestimonials.length && (
        <div style={{ textAlign: 'center', marginTop: '2em' }}>
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '2em auto 0', background: 'var(--brand-white)', border: '2px solid var(--brand-red)', borderRadius: '1em', boxShadow: '0 2px 12px rgba(185,28,28,0.06)', padding: '2em' }}>
        <h3 style={{ marginBottom: 16 }}>Add Your Testimonial</h3>
        <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <textarea name="message" placeholder="Your Review" value={form.message} onChange={handleChange} required rows={2} />
        <label style={{ display: 'block', marginBottom: 12 }}>
          Rating:
          <select name="rating" value={form.rating} onChange={handleChange} style={{ marginLeft: 8 }}>
            {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container">
      <h2>About Samrat Classes</h2>
      <p style={{ maxWidth: 700, margin: '1.5em auto', fontSize: '1.15em', color: '#444' }}>
        For over 23 years, Samrat Classes has been dedicated to nurturing academic excellence and holistic development in students. Our experienced faculty, personalized attention, and proven track record make us the preferred choice for board exam preparation.
      </p>
    </section>
  );
}

function WhatWeOffer() {
  // SVG icons from open source (simple, inline for now)
  const subjects = [
    { name: 'Maths', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="30" textAnchor="middle" fontSize="28" fill="#B91C1C" fontWeight="bold">∑</text></svg> },
    { name: 'Chemistry', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><circle cx="24" cy="24" r="12" fill="#B91C1C" opacity="0.15"/><path d="M24 14v12l8 8" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/></svg> },
    { name: 'Biology', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><ellipse cx="24" cy="24" rx="10" ry="16" stroke="#B91C1C" strokeWidth="3"/><circle cx="24" cy="24" r="3" fill="#B91C1C"/></svg> },
    { name: 'Physics', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><circle cx="24" cy="24" r="10" stroke="#B91C1C" strokeWidth="3"/><path d="M24 14v20M14 24h20" stroke="#B91C1C" strokeWidth="3"/></svg> },
    { name: 'Economics', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><path d="M14 34l8-12 6 8 6-10" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round"/><circle cx="14" cy="34" r="2" fill="#B91C1C"/><circle cx="22" cy="22" r="2" fill="#B91C1C"/><circle cx="28" cy="30" r="2" fill="#B91C1C"/><circle cx="34" cy="20" r="2" fill="#B91C1C"/></svg> },
    { name: 'Business Studies', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><rect x="16" y="16" width="16" height="16" rx="3" stroke="#B91C1C" strokeWidth="3"/><path d="M16 24h16" stroke="#B91C1C" strokeWidth="3"/></svg> },
    { name: 'Hindi', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="30" textAnchor="middle" fontSize="24" fill="#B91C1C" fontWeight="bold">हिं</text></svg> },
    { name: 'English', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="30" textAnchor="middle" fontSize="22" fill="#B91C1C" fontWeight="bold">A</text></svg> },
    { name: 'Marathi', icon: <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#F3F4F6"/><text x="24" y="30" textAnchor="middle" fontSize="22" fill="#B91C1C" fontWeight="bold">म</text></svg> },
  ];
  return (
    <section className="container" style={{ marginTop: 32, marginBottom: 32 }}>
      <h2 style={{ color: '#B91C1C', marginBottom: 24 }}>What We Offer</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5em', justifyContent: 'center' }}>
        {subjects.map(subj => (
          <div key={subj.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 90 }}>
            {subj.icon}
            <div style={{ marginTop: 8, fontWeight: 600, color: '#B91C1C', fontSize: '1.05em', textAlign: 'center' }}>{subj.name}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, color: '#444', fontWeight: 500, textAlign: 'center', fontSize: '1.1em' }}>
        We cater for IGCSE, ICSE, CBSE, ISC, A Levels, IBDP. All subjects, one stop.
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: '#1a1a1a', color: '#fff', padding: '2.5em 0 1.5em 0', marginTop: 48, fontSize: '1.08em', borderTop: '4px solid #B91C1C' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '3em', alignItems: 'flex-start', justifyContent: 'center' }}>
        <div style={{ flex: '1 1 320px', minWidth: 320, maxWidth: 480 }}>
          <h2 style={{ color: '#FFD700' }}>Contact Us</h2>
          <div style={{ marginBottom: 12 }}>
            <div><b>Phone:</b> <a href="tel:+919820098207" style={{ color: '#FFD700' }}>9820098207</a>, <a href="tel:+918369800781" style={{ color: '#FFD700' }}>8369800781</a></div>
            <div><b>Address:</b> Vimal Apartments, SV Road, Goregaon West, Mumbai</div>
            <div><b>Email:</b> <a href="mailto:sushilsemlani@gmail.com" style={{ color: '#FFD700' }}>sushilsemlani@gmail.com</a></div>
          </div>
        </div>
        <div style={{ flex: '1 1 320px', minWidth: 320, maxWidth: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: 16, color: '#FFD700' }}>Our Location</h3>
          <iframe
            title="Samrat Classes Location"
            src="https://www.google.com/maps?q=Jsb+Groups+Vimal+Apartment,+Jsb+Groups,+Swami+Vivekananda+Rd,+Mahesh+Nagar,+Goregaon+West,+Mumbai,+Maharashtra+400104&output=embed"
            width="100%"
            height="180"
            style={{ border: 0, borderRadius: '1em', boxShadow: '0 2px 12px rgba(185,28,28,0.06)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #333', marginTop: 32, paddingTop: 18, textAlign: 'center', fontSize: '0.98em', color: '#ccc' }}>
        <div className="footer-links-row" style={{ marginBottom: 8, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1em', padding: '0 1em' }}>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} style={{ color: '#FFD700', textDecoration: 'none', fontWeight: 600, whiteSpace: 'nowrap' }}>{link.label}</a>
          ))}
        </div>
        {/* Responsive styles for footer links */}
        <style>{`
          @media (max-width: 700px) {
            .footer-links-row {
              flex-direction: column !important;
              align-items: center !important;
              gap: 0.5em !important;
              padding: 0 0.5em !important;
            }
            .footer-links-row a {
              font-size: 1em !important;
              margin: 0 !important;
            }
          }
        `}</style>
        <div style={{ marginBottom: 4 }}>
          &copy; {new Date().getFullYear()} Samrat Classes. All rights reserved.
          <a href="/admin/login" style={{ fontSize: '0.8em', marginLeft: 8, color: '#888', textDecoration: 'none', verticalAlign: 'super' }} title="Admin Login">🔒</a>
        </div>
        <div>Made by Samrat Team</div>
      </div>
    </footer>
  );
}

function AppRoutes({ token, setToken }) {
  const location = useLocation();
  const hideNav = location.pathname.startsWith('/admin') || location.pathname.startsWith('/dashboard');

  return (
    <>
      <TopContactBar />
      <TestNavbar />
      
  
      <Routes>
        <Route path="/admin/login" element={<AdminLogin setToken={setToken} />} />
        <Route path="/admin" element={<AdminLogin setToken={setToken} />} />
        <Route path="/dashboard/*" element={
          token
            ? <AdminDashboard token={token} setToken={setToken} />
            : <Navigate to="/admin/login" replace />
        } />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/*" element={<PublicHome />} />
      </Routes>
      {!hideNav && <Footer />}
    </>
  );
}

function App() {
  const [token, setToken] = useState(() => {
    const t = localStorage.getItem("adminToken");
    return t && t !== "undefined" && t !== "null" ? t : "";
  });

  console.log("TOKEN STATE:", token, "LOCALSTORAGE:", localStorage.getItem("adminToken"));

  return (
    <BrowserRouter>
      <AppRoutes token={token} setToken={setToken} />
    </BrowserRouter>
  );
}

export default App
