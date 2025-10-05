import { useState, useEffect, useRef } from 'react';
import banner1 from './assets/banner.webp';
import banner2 from './assets/banner2.webp';
import banner3 from './assets/banner3.jpeg';
import banner4 from './assets/banner4.jpeg';
import banner5 from './assets/banner5.jpeg';

export default function Hero() {
  const images = [banner1, banner2, banner3, banner4, banner5];
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearTimeout(timeoutRef.current);
  }, [index, images.length]);

  return (
    <section
      id="home"
      className="hero-gradient"
      style={{
        position: 'relative',
        minHeight: 320,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '3.5em 0 2.5em 0',
        background: 'none',
      }}
    >
      {/* Vertical sliding banner images */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 1s cubic-bezier(.23,1.01,.32,1)',
          transform: `translateY(-${index * 100}%)`,
        }}>
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Samrat Classes Banner ${i+1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.5,
                minHeight: 320,
                maxHeight: 600,
                flex: '0 0 100%',
                transition: 'opacity 0.5s',
              }}
            />
          ))}
        </div>
      </div>
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', width: '100%', marginTop: '6em' }}>
        <h1 style={{ color: '#B91C1C', textShadow: '0 2px 16px #fff, 0 1px 0 #fff8', fontWeight: 900 }}>Empowering Students for 23+ Years</h1>
        <div style={{ fontSize: '1.35em', fontWeight: 700, color: '#B91C1C', textShadow: '0 2px 16px #fff, 0 1px 0 #fff8', margin: '0.7em 0 0.2em 0' }}>
          Join the legacy of excellent education.
        </div>
      </div>
    </section>
  );
} 