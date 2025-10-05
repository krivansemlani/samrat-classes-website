import { useState } from "react";

export default function Contact() {
  return (
    <section id="contact" className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '3em', alignItems: 'flex-start', justifyContent: 'center' }}>
      <div style={{ flex: '1 1 320px', minWidth: 320, maxWidth: 480 }}>
        <h2>Contact Us</h2>
        <div style={{ fontSize: '1.2em', margin: '2em 0', color: '#B91C1C', fontWeight: 600 }}>
          <div>Business Numbers:</div>
          <div style={{ marginTop: 12 }}>
            <a href="tel:+919820098207" style={{ color: '#B91C1C', textDecoration: 'none', fontSize: '1.3em', fontWeight: 700 }}>+91 9820098207</a><br/>
            <a href="tel:+918369800871" style={{ color: '#B91C1C', textDecoration: 'none', fontSize: '1.3em', fontWeight: 700 }}>+91 8369800871</a>
          </div>
        </div>
      </div>
      <div style={{ flex: '1 1 320px', minWidth: 320, maxWidth: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h3 style={{ marginBottom: 16 }}>Our Location</h3>
        <iframe
          title="Samrat Classes Location"
          src="https://www.google.com/maps?q=Jsb+Groups+Vimal+Apartment,+Jsb+Groups,+Swami+Vivekananda+Rd,+Mahesh+Nagar,+Goregaon+West,+Mumbai,+Maharashtra+400104&output=embed"
          width="100%"
          height="240"
          style={{ border: 0, borderRadius: '1em', boxShadow: '0 2px 12px rgba(185,28,28,0.06)' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
} 