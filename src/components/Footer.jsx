import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle, ArrowUp } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalog';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="nv-footer">
      <div className="container nv-footer-grid">
        <div className="nv-footer-brand">
          <a href="#home" className="nv-logo">
            <span className="nv-logo-main">Nailverse</span>
            <span className="nv-logo-sub">by g</span>
          </a>
          <p>
            We believe nails are your ultimate statement accessory. Hand-painted clip-on nails and
            bespoke natural nail artistry crafted in Kalyan, Maharashtra, with love across Mumbai.
          </p>
          <div className="nv-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={17} />
            </a>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div className="nv-footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#shop">Clip-On Shop</a>
            </li>
            <li>
              <a href="#customizer">Custom Clip-On Lab</a>
            </li>
            <li>
              <a href="#services">Nail Services</a>
            </li>
            <li>
              <a href="#gallery">Nail Art Gallery</a>
            </li>
            <li>
              <a href="#booking">Book Appointment</a>
            </li>
          </ul>
        </div>

        <div className="nv-footer-col">
          <h4>Contact &amp; Studio</h4>
          <ul className="nv-contact-list">
            <li>
              <Phone size={15} />
              <a href={`tel:${STUDIO_INFO.phone}`}>{STUDIO_INFO.phone}</a>
            </li>
            <li>
              <Mail size={15} />
              <a href={`mailto:${STUDIO_INFO.email}`}>{STUDIO_INFO.email}</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>{STUDIO_INFO.address}</span>
            </li>
          </ul>
        </div>

        <div className="nv-footer-col">
          <h4>Open Hours</h4>
          <ul className="nv-hours-footer">
            {STUDIO_INFO.hours.map((h) => (
              <li key={h.day}>
                <strong>{h.day}</strong>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nv-footer-bottom">
        <div className="container nv-footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} {STUDIO_INFO.brandName} · Kalyan, Maharashtra &amp; Mumbai
            Delivery. All Rights Reserved.
          </span>
          <button
            type="button"
            className="nv-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
