import Hero from "./Hero";
import About from "./About";
import Testimonials from "./Testimonials";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import WhatWeOffer from './WhatWeOffer';

function RollingStats() {
  const [students, setStudents] = useState(0);
  const [team, setTeam] = useState(0);
  const [branches, setBranches] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;
    let start = null;
    const studentTarget = 1000;
    const teamTarget = 20;
    const branchTarget = 3;
    function animate(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 1200, 1); // 1.2s duration
      setStudents(Math.floor(progress * studentTarget));
      setTeam(Math.floor(progress * teamTarget));
      setBranches(Math.floor(progress * branchTarget));
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setStudents(studentTarget);
        setTeam(teamTarget);
        setBranches(branchTarget);
      }
    }
    requestAnimationFrame(animate);
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} style={{ width: '100%', maxWidth: 'none', padding: '2.5em 0', background: 'transparent' }}>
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
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
        <h2 style={{ color: '#B91C1C', fontWeight: 700, fontSize: '2em', marginBottom: 8 }}>Our Impact in Numbers</h2>
        <div style={{ color: '#444', fontSize: '1.1em', marginBottom: 28, textAlign: 'center', maxWidth: 600 }}>
          We're proud of our journey and the lives we've touched. Here's a quick look at what makes Samrat Classes a trusted name in education.
        </div>
        <div className="impact-stats-row" style={{ display: 'flex', justifyContent: 'center', gap: '4em', fontWeight: 700, fontSize: '2.1em', color: '#B91C1C', letterSpacing: 1, width: '100%', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center', flex: '1 1 120px', minWidth: 100 }}>
            <span style={{ fontSize: '1.5em', color: '#16a34a', transition: 'color 0.3s' }}>{students}+</span><br />
            <span style={{ fontSize: '0.5em', color: '#444', fontWeight: 500 }}>Happy Students</span>
          </div>
          <div style={{ textAlign: 'center', flex: '1 1 120px', minWidth: 100 }}>
            <span style={{ fontSize: '1.5em', color: '#16a34a', transition: 'color 0.3s' }}>{team}+</span><br />
            <span style={{ fontSize: '0.5em', color: '#444', fontWeight: 500 }}>Team Size</span>
          </div>
          <div style={{ textAlign: 'center', flex: '1 1 120px', minWidth: 100 }}>
            <span style={{ fontSize: '1.5em', color: '#16a34a', transition: 'color 0.3s' }}>{branches}+</span><br />
            <span style={{ fontSize: '0.5em', color: '#444', fontWeight: 500 }}>Branches</span>
          </div>
        </div>
      </div>
      {/* Responsive styles for Impact in Numbers */}
      <style>{`
        @media (max-width: 700px) {
          .impact-stats-row {
            flex-direction: column !important;
            gap: 1.2em !important;
            font-size: 1.2em !important;
            align-items: center !important;
          }
          .impact-stats-row > div {
            min-width: 0 !important;
            width: 100% !important;
            font-size: 1em !important;
          }
        }
      `}</style>
    </section>
  );
}

function LatestPosts() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    fetch("https://api.samratclasses.com/api/posts")
      .then(res => res.json())
      .then(data => setPosts(data.slice(0, 3)));
  }, []);
  if (!posts.length) return null;
  return (
    <section className="container" style={{ marginTop: 32 }}>
      <h2>Latest News & Promotions</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2em' }}>
        {posts.map(post => (
          <div key={post.id} className="card" style={{ minWidth: 260, maxWidth: 340, flex: '1 1 260px' }}>
            <h3>{post.title}</h3>
            <div>{post.content}</div>
            {post.image_url && <img src={post.image_url} alt="Post" style={{ width: '100%', marginTop: 12, borderRadius: 8 }} />}
            <div style={{ color: '#888', fontSize: 12, marginTop: 8 }}>Posted on {new Date(post.created_at).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => { navigate('/posts'); setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0); }}>See all posts</button>
      </div>
    </section>
  );
}

export default function PublicHome() {
  return (
    <div style={{ background: 'var(--brand-white)', minHeight: '100vh' }}>
      <Hero />
      <About />
      <RollingStats />
      <WhatWeOffer />
      <LatestPosts />
      <Testimonials />
    </div>
  );
} 