import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./assets/logo2.png";

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
  { label: 'Posts', href: '/posts' },
];

export default function TestNavbar() {
  const [expanded, setExpanded] = useState(false);
  const handleNavClick = () => setExpanded(false);
  const handleContactClick = (e) => {
    e.preventDefault();
    setExpanded(false);
    const footer = document.querySelector('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm"
        style={{
          borderBottom: '2px solid #B91C1C',
          marginTop: 0,
          paddingTop: '0.5em'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '2em 0', paddingBottom: '2em 0' }}>
          <Link className="navbar-brand d-flex align-items-center" to="/" style={{ display: 'flex', alignItems: 'center', fontWeight: 800, fontSize: '1.5em', letterSpacing: '1px', color: '#B91C1C', margin: 0, padding: 0 }}>
            <img src={logo} alt="Samrat Classes Logo" style={{ height: 40, width: 40, marginRight: 12, marginTop: '0.5em', objectFit: 'contain', background: 'var(--brand-white)', display: 'block', verticalAlign: 'middle' }} />
            <span style={{ display: 'flex', alignItems: 'center', height: '100%', marginTop: '0.7em' }}>
              Samrat Classes
              <sup style={{ fontSize: '0.5em', marginLeft: 4, color: '#B91C1C', fontWeight: 650 }}>™</sup>
            </span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={expanded}
            onClick={() => setExpanded(e => !e)}
            style={{ zIndex: 1100, marginRight: '10px' }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse${expanded ? ' show' : ''}`}
            style={{ position: 'relative' }}
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2em' , marginTop: '1em'}}>
              {NAV_LINKS.map(link => (
                <li className="nav-item" key={link.href}>
                  {link.label === 'Contact' ? (
                    <a className="nav-link" href="#contact" onClick={handleContactClick} style={{ color: '#B91C1C' }}>{link.label}</a>
                  ) : link.href.startsWith('#') ? (
                    <a className="nav-link" href={link.href} onClick={handleNavClick} style={{ color: '#B91C1C' }}>{link.label}</a>
                  ) : (
                    <Link className="nav-link" to={link.href} onClick={handleNavClick} style={{ color: '#B91C1C' }}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      {/* Custom mobile navbar styles */}
      {/* Removed problematic custom CSS for mobile navbar collapse */}
      {/* Mobile-specific compact navbar styles */}
      <style>{`
        @media (min-width: 992px) {
          .navbar-nav .nav-link {
            font-size: 1.15em !important;
          }
          .navbar-nav {
            gap: 2.5em !important;
          }
          .navbar {
            padding-top: 0.5em !important;
          }
          .navbar .container {
            padding-top: 0.5em !important;
            padding-bottom: 0.5em !important;
          }
        }
        @media (max-width: 991.98px) {
          /* Decrease padding and font size for nav links */
          .navbar-nav .nav-link {
            padding-top: 0.3em !important;
            padding-bottom: 0.3em !important;
            padding-left: 0.7em !important;
            padding-right: 0.7em !important;
            font-size: 0.85em !important;
            line-height: 0.5 !important; /* Decreased line-height */
          }
          /* Remove margin and border between nav items */
          .navbar-nav {
            padding: 0 !important; /* Decreased padding */
            margin: 0 !important;  /* Decreased margin */
            align-items: flex-start !important; /* Align menu to left */
            text-align: left !important; /* Align text to left */
          }
          .navbar-nav .nav-item {
            margin: 0 !important; /* Decreased margin */
            border-bottom: none !important; /* Removed border */
          }
          .navbar-collapse {
            padding-top: 0.1em !important;
            padding-bottom: 0.1em !important;
          }
          /* Responsive brand/logo size and alignment */
          .navbar-brand {
            font-size: 1.1em !important;
            padding: 0.2em 0 !important;
          }
          .navbar-brand img {
            height: 32px !important;
            width: 32px !important;
            margin-right: 8px !important;
          }
          .navbar .container {
            padding: 0.5em 0 !important;
          }
          .navbar-toggler {
            padding: 0.25rem 0.5rem !important;
            font-size: 1.1rem !important;
            width: 36px !important;
            height: 36px !important;
            margin-right: 10px !important;
          }
          .navbar-toggler .navbar-toggler-icon {
            width: 22px !important;
            height: 22px !important;
          }
        }
        @media (max-width: 600px) {
          .navbar-brand {
            font-size: 0.85em !important;
            display: flex !important;
            align-items: center !important;
          }
          .navbar-brand img {
            height: 38px !important;
            width: 38px !important;
            margin-right: 8px !important;
            margin-left: 0 !important;
            display: block;
          }
          /* Always show brand text on mobile */
          .navbar-brand span, .navbar-brand .brand-text {
            display: flex !important;
            align-items: center !important;
          }
        }
      `}</style>
      {/* Global slim red scrollbar */}
      <style>{`
        ::-webkit-scrollbar {
          width: 5px;
        }
        ::-webkit-scrollbar-thumb {
          background: #B91C1C;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        /* For Firefox */
        html {
          scrollbar-width: thin;
          scrollbar-color: #B91C1C transparent;
        }
      `}</style>
    </>
  );
} 