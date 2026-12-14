import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/catalog';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="nv-about section-pad">
      <svg className="nv-leaf-bg nv-leaf-top" viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <path
          d="M20 150C40 85 90 40 160 20C140 90 95 135 20 150Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M20 150C75 100 115 65 160 20" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="container nv-about-grid">
        <div className="nv-about-content">
          <span className="eyebrow">The Art of Nails</span>
          <h2 className="section-heading">
            Crafted in <span className="accent">Kalyan</span>, Worn Across Mumbai
          </h2>

          <p className="nv-about-text">
            At <strong>Nailversebyg</strong>, beauty isn’t one-size-fits-all—it’s personal expression
            right down to your fingertips. Born in Kalyan, Maharashtra, our studio blends
            studio-grade nail care with Pinterest-worthy Gen Z creativity.
          </p>

          <p className="nv-about-text">
            Whether you’re stepping into our Kalyan West studio for glossy natural nail art and
            extensions, or ordering custom-fitted reusable clip-on nails delivered straight to your
            doorstep in Mumbai, Thane, or Navi Mumbai, every set is hand-painted with zero shortcuts.
          </p>

          <div className="nv-about-stats">
            <div className="nv-stat-item">
              <strong>500+</strong>
              <span>Custom Sets &amp; Happy Clients</span>
            </div>
            <div className="nv-stat-item">
              <strong>100%</strong>
              <span>Hand-Painted Gel Art</span>
            </div>
            <div className="nv-stat-item">
              <strong>8+</strong>
              <span>Mumbai Cities Covered</span>
            </div>
          </div>

          <div className="nv-city-chips">
            <span className="nv-chips-label">
              <MapPin size={14} /> Serving:
            </span>
            {STUDIO_INFO.serviceCities.slice(0, 6).map((city) => (
              <span key={city} className="nv-city-chip">
                {city}
              </span>
            ))}
          </div>

          <a href="#services" className="btn-outline">
            See Our Services
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="nv-about-collage">
          <div className="nv-collage-back">
            <img
              src="/images/luxury-collection-quartet.jpg"
              alt="Nailversebyg luxury clip-on nail collection in travel cases"
            />
          </div>
          <div className="nv-collage-front">
            <img
              src="/images/velvet-wine-cutout.jpg"
              alt="Velvet wine and molten gold sculpted nail set"
            />
          </div>
          <span className="script-flourish nv-about-script">Get Your Nails...</span>
        </div>
      </div>
    </section>
  );
}
