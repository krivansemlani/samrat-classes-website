import { useState, useEffect } from "react";
import axios from "axios";

function StarRating({ rating }) {
  return (
    <span style={{ color: 'var(--brand-red)', fontWeight: 700 }}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: '', message: '', rating: 5 });
  const [current, setCurrent] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [mobileCount, setMobileCount] = useState(3); // 👈 new state

  useEffect(() => {
    axios.get('https://samratclasses.com/api/testimonials')
      .then(res => setTestimonials(res.data))
      .catch(err => console.error('Error fetching testimonials:', err));
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 700) setPerPage(1);
      else if (window.innerWidth < 1100) setPerPage(2);
      else setPerPage(3);
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  const sortedTestimonials = [...testimonials].sort((a, b) => b.rating - a.rating);

  const total = sortedTestimonials.length;
  const maxIndex = Math.max(0, total - perPage);
  const showLeft = current > 0;
  const showRight = current < maxIndex;

  return (
    <section id="testimonials" className="container">
      <h2>Testimonials <span>({testimonials.length})</span></h2>
      <div style={{ height: 32 }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1em', position: 'relative', width: '100%' }}>
        {perPage !== 1 && showLeft && (
          <button aria-label="Previous" onClick={() => setCurrent(c => Math.max(0, c - perPage))} style={{ fontSize: 32, background: 'none', border: 'none', color: '#B91C1C', cursor: 'pointer', zIndex: 2, padding: '0 0.2em' }}>&#8592;</button>
        )}
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div style={{
            display: 'flex',
            gap: '2em',
            transition: 'transform 0.6s cubic-bezier(.23,1.01,.32,1)',
            transform: perPage === 1 ? 'none' : `translateX(-${current * (100 / perPage)}%)`,
            willChange: 'transform',
            flexWrap: perPage === 1 ? 'wrap' : 'nowrap',
            justifyContent: perPage === 1 ? 'center' : 'initial'
          }}>
            {sortedTestimonials
              .slice(0, perPage === 1 ? mobileCount : total)
              .map((t, i) => (
                <div
                  className="card"
                  key={i}
                  style={{
                    minWidth: 260,
                    maxWidth: 320,
                    flex: '1 1 260px',
                    position: 'relative',
                    paddingTop: 56,
                    background: 'linear-gradient(135deg, #fff 80%, #ffe5e5 100%)',
                    boxShadow: '0 4px 24px rgba(185,28,28,0.10)',
                    border: '2px solid #FFD700',
                    borderRadius: 18,
                    marginBottom: perPage === 1 ? '2em' : 0
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 8,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: '#B91C1C',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    fontWeight: 700,
                    boxShadow: '0 2px 8px #b91c1c22',
                    border: '2.5px solid #fff',
                    zIndex: 2
                  }}>{t.name?.[0]?.toUpperCase() || 'U'}</div>
                  <div style={{
                    position: 'absolute',
                    top: 12,
                    right: 18,
                    fontSize: 44,
                    color: '#FFD700',
                    opacity: 0.13,
                    fontFamily: 'serif',
                    zIndex: 1
                  }}>&ldquo;</div>
                  <div style={{ fontWeight: 700, marginBottom: 8, textAlign: 'center', marginTop: 16 }}>{t.name}</div>
                  <div style={{ fontStyle: 'italic', marginBottom: 8, textAlign: 'center', color: '#B91C1C', fontSize: '1.08em' }}>&ldquo;{t.message}&rdquo;</div>
                  <div style={{ textAlign: 'center', marginTop: 8 }}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <span key={idx} style={{ color: '#FFD700', fontSize: 20, marginRight: 2 }}>★</span>
                    ))}
                    {Array.from({ length: 5 - t.rating }).map((_, idx) => (
                      <span key={idx} style={{ color: '#eee', fontSize: 20, marginRight: 2 }}>★</span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
        {perPage !== 1 && showRight && (
          <button aria-label="Next" onClick={() => setCurrent(c => Math.min(maxIndex, c + perPage))} style={{ fontSize: 32, background: 'none', border: 'none', color: '#B91C1C', cursor: 'pointer', zIndex: 2, padding: '0 0.2em' }}>&#8594;</button>
        )}
      </div>

      {/* Load More Button only on mobile */}
      {perPage === 1 && mobileCount < total && (
        <div style={{ textAlign: 'center', marginTop: '1em' }}>
          <button
            onClick={() => setMobileCount(c => c + 3)}
            style={{
              fontSize: '1em',
              background: '#B91C1C',
              color: '#fff',
              border: 'none',
              padding: '0.6em 1.2em',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Load More
          </button>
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
