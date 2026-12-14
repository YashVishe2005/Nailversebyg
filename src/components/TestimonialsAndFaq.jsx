import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Minus, Quote } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/catalog';
import './TestimonialsAndFaq.css';

export default function TestimonialsAndFaq() {
  const [activeReview, setActiveReview] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const current = TESTIMONIALS[activeReview];

  const handlePrev = () => {
    setActiveReview((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  };

  const handleNext = () => {
    setActiveReview((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));
  };

  return (
    <>
      {/* Testimonials matching reference overlapping arch + white quote card */}
      <section className="nv-testimonials section-pad">
        <div className="container">
          <div className="nv-section-head">
            <span className="eyebrow eyebrow-centered">Testimonials</span>
            <h2 className="section-heading">
              Happy Clients, <span className="accent">Happy Us</span>
            </h2>
          </div>

          <div className="nv-testi-stage">
            <div className="nv-testi-arch">
              <img src={current.image} alt={current.tag} />
            </div>

            <div className="nv-testi-card">
              <Quote size={28} className="nv-quote-icon" />
              <p className="nv-testi-quote">“{current.quote}”</p>
              <div className="nv-testi-author">
                <strong>{current.name}</strong>
                <span>
                  {current.location} · {current.tag}
                </span>
              </div>
            </div>
          </div>

          <div className="nv-testi-controls">
            <button type="button" onClick={handlePrev} aria-label="Previous review">
              <ChevronLeft size={18} />
            </button>
            <div className="nv-testi-dots">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={idx === activeReview ? 'is-active' : ''}
                  onClick={() => setActiveReview(idx)}
                  aria-label={`View review by ${t.name}`}
                />
              ))}
            </div>
            <button type="button" onClick={handleNext} aria-label="Next review">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* FAQs matching reference circular photo + clean accordion */}
      <section className="nv-faqs section-pad">
        <div className="container">
          <div className="nv-section-head">
            <span className="eyebrow eyebrow-centered">FAQs</span>
            <h2 className="section-heading">
              Quick Answers <span className="accent">for You</span>
            </h2>
          </div>

          <div className="nv-faq-grid">
            <div className="nv-faq-photo">
              <img
                src="/images/cherry-polka-french.jpg"
                alt="Cherry polka-dot French clip-on nails by Nailversebyg"
                loading="lazy"
              />
            </div>

            <div className="nv-faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`nv-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="nv-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                    </button>
                    {isOpen && <div className="nv-faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
