import logo from "./assets/logo2.png";
import "./index.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
  { label: 'Posts', href: '/posts' },
  { label: 'Infrastructure', href: '/infrastructure' },
];

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const handleNavClick = () => setExpanded(false);
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm" style={{ borderBottom: '2px solid #B91C1C', position: 'sticky', top: 0, zIndex: 10 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1em 0' }}>
        <Link className="navbar-brand d-flex align-items-center" to="/" style={{ fontWeight: 800, fontSize: '1.5em', letterSpacing: '1px', color: '#B91C1C', textTransform: 'uppercase' }}>
          <img src={logo} alt="Samrat Classes Logo" style={{ height: 40, width: 40, marginRight: 12, objectFit: 'contain', background: 'var(--brand-white)' }} />
          SAMRAT CLASSES
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded(e => !e)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${expanded ? ' show' : ''}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2em' }}>
            {NAV_LINKS.map(link => (
              <li className="nav-item" key={link.href}>
                {link.href.startsWith('#') ? (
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
  );
} 