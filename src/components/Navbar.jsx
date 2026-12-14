import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, CalendarHeart, Sparkles } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Custom Lab', href: '#customizer' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount, onOpenCart, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['home', 'about', 'services', 'shop', 'customizer', 'gallery', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`nv-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nv-promo-strip">
        <span>
          <Sparkles size={13} /> Kalyan Studio &amp; Mumbai-Wide Clip-On Delivery · Use code{' '}
          <strong>GLOW20</strong> for 20% off your first custom set
        </span>
      </div>

      <div className="container nv-nav-inner">
        <a href="#home" className="nv-logo" aria-label="Nailversebyg Home">
          <span className="nv-logo-main">Nailverse</span>
          <span className="nv-logo-sub">by g</span>
        </a>

        <nav className="nv-desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const id = item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nv-nav-link ${activeSection === id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nv-nav-actions">
          <button
            type="button"
            className="btn-outline nv-book-btn"
            onClick={() => onOpenBooking()}
          >
            <CalendarHeart size={16} />
            <span>Book Studio</span>
          </button>

          <button
            type="button"
            className="nv-cart-btn"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag size={20} />
            <span className="nv-cart-badge">{cartCount}</span>
          </button>

          <button
            type="button"
            className="nv-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="nv-mobile-drawer">
          <nav className="nv-mobile-links" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nv-mobile-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="btn-solid nv-mobile-book"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
          >
            <CalendarHeart size={17} />
            Book Kalyan Studio Visit
          </button>
        </div>
      )}
    </header>
  );
}
