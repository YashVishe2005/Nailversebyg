import React from 'react';
import { MapPin, Sparkles, ArrowRight, Star } from 'lucide-react';
import './Hero.css';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="home" className="nv-hero">
      <div className="container nv-hero-grid">
        <div className="nv-hero-copy animate-fade-up">
          <div className="nv-hero-pill">
            <MapPin size={14} />
            <span>Kalyan Studio · Delivery Across Mumbai</span>
          </div>

          <h1 className="nv-hero-title">
            Our Signature
            <br />
            <span className="nv-hero-title-accent">Nailverse</span> Studio
          </h1>

          <p className="nv-hero-desc">
            At <strong>Nailversebyg</strong>, nails are your boldest accessory. From bespoke
            hand-painted <strong>clip-on (press-on) nails</strong> delivered across Mumbai to
            aesthetic <strong>natural nail art &amp; extensions</strong> at our Kalyan studio, every
            set is crafted to match your exact vibe.
          </p>

          <div className="nv-hero-actions">
            <button
              type="button"
              className="btn-solid"
              onClick={() => onOpenBooking()}
            >
              Book Appointment
              <ArrowRight size={16} />
            </button>
            <a href="#shop" className="btn-outline">
              Shop Clip-On Sets
            </a>
            <a href="#customizer" className="btn-pill-soft">
              <Sparkles size={15} />
              Customize Yours
            </a>
          </div>

          <div className="nv-hero-trust">
            <div className="nv-trust-stars">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={14} fill="#9d4359" stroke="#9d4359" />
              ))}
              <span>4.9/5 from 350+ Gen Z &amp; Bridal Clients</span>
            </div>
            <span className="nv-trust-dot">•</span>
            <span>Reusable Salon Soft-Gel Tips</span>
          </div>
        </div>

        <div className="nv-hero-visual">
          <div className="nv-hero-ring" aria-hidden="true" />
          <div className="nv-circle-main">
            <img
              src="/images/burgundy-floral-french.jpg"
              alt="Hand-painted burgundy floral French clip-on nails by Nailversebyg"
            />
          </div>
          <div className="nv-circle-overlap">
            <img
              src="/images/ivory-gold-french.jpg"
              alt="Ivory ribbon gold chrome French press-on nails by Nailversebyg"
            />
          </div>

          <div className="nv-hero-float-card">
            <span className="nv-float-label">Custom Fit</span>
            <strong>10-Finger Precision</strong>
            <small>Ready-made &amp; bespoke press-ons</small>
          </div>
        </div>
      </div>
    </section>
  );
}
