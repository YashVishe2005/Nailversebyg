import React, { useState } from 'react';
import { Sparkles, Check, Copy } from 'lucide-react';
import './WhyChooseAndOffer.css';

const REASONS = [
  {
    title: 'True Salon Soft-Gel Quality',
    text: 'Never flimsy plastic—our clip-ons are sculpted on durable soft-gel tips with salon gel polish and multi-layer gloss topcoat.',
  },
  {
    title: 'Zero Natural Nail Damage',
    text: 'Switch sets for college fests, weddings, or date nights using jelly tabs or gentle glue—keep your natural nails strong underneath.',
  },
  {
    title: 'Kalyan Studio + Mumbai Delivery',
    text: 'Drop by our Kalyan West studio for in-person nail art & sizing, or get custom clip-ons shipped across Mumbai, Thane & Navi Mumbai.',
  },
  {
    title: '100% Custom Sizing & Designs',
    text: 'Pick your nail shape, exact millimeter fit, and even share your outfit swatch for a completely tailored look.',
  },
];

export default function WhyChooseAndOffer({ onApplyPromo }) {
  const [copied, setCopied] = useState(false);

  const handleClaimOffer = () => {
    navigator.clipboard?.writeText('GLOW20').catch(() => {});
    setCopied(true);
    onApplyPromo('GLOW20');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <>
      <section className="nv-why section-pad">
        <div className="container nv-why-grid">
          <div className="nv-why-copy">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="section-heading">
              The Best Place for a <span className="accent">Nail Makeover</span>
            </h2>
            <p className="nv-why-intro">
              Loved by Gen Z fashion girls across Kalyan and Mumbai for intricate hand-painted art,
              snug custom sizing, and effortless reusability.
            </p>

            <div className="nv-reasons-list">
              {REASONS.map((r) => (
                <div key={r.title} className="nv-reason-item">
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="nv-why-photos">
            <div className="nv-why-photo-top">
              <img
                src="/images/rosewater-wine-petal.jpg"
                alt="Rosewater pink and wine French nails with blooming flower"
                loading="lazy"
              />
            </div>
            <div className="nv-why-photo-bottom">
              <img
                src="/images/champagne-gold-foil.jpg"
                alt="Champagne gold foil glaze short oval clip-on nails"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wavy Editorial Monthly Offer Band matching reference layout */}
      <section className="nv-offer-band" aria-label="First Order Promo Offer">
        <svg
          className="nv-wave nv-wave-top"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C180,95 360,0 540,45 C720,90 900,0 1080,45 C1260,90 1350,30 1440,45 L1440,0 L0,0 Z"
            fill="#f1ece9"
          />
        </svg>

        <div className="container nv-offer-inner">
          <span className="nv-offer-eyebrow">
            <Sparkles size={14} /> First-Time Drop Offer
          </span>
          <h2>20% Off Your First Set</h2>
          <p>
            Whether you’re ordering a bespoke clip-on box online or booking natural nail art at our
            Kalyan studio, unlock <strong>20% off</strong> with code <strong>GLOW20</strong>.
          </p>
          <div className="nv-offer-actions">
            <button type="button" className="nv-offer-btn" onClick={handleClaimOffer}>
              {copied ? (
                <>
                  <Check size={16} /> Code GLOW20 Applied to Bag!
                </>
              ) : (
                <>
                  <Copy size={16} /> Claim &amp; Apply GLOW20
                </>
              )}
            </button>
            <a href="#shop" className="nv-offer-link">
              Browse Clip-On Shop →
            </a>
          </div>
        </div>

        <svg
          className="nv-wave nv-wave-bottom"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C180,0 360,90 540,45 C720,0 900,90 1080,45 C1260,0 1350,60 1440,45 L1440,90 L0,90 Z"
            fill="#fcf7f4"
          />
        </svg>
      </section>
    </>
  );
}
