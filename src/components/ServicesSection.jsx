import React from 'react';
import { ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import './ServicesSection.css';

export default function ServicesSection({ onBookService }) {
  return (
    <section id="services" className="nv-services section-pad">
      <div className="container">
        <div className="nv-section-head">
          <span className="eyebrow eyebrow-centered">Our Services</span>
          <h2 className="section-heading">
            Transform Your Look at <span className="accent">Nailversebyg</span>
          </h2>
          <p className="section-sub">
            Visit our cozy Kalyan West studio or book custom press-ons online. Every service uses
            salon-safe, HEMA-gentle gel formulas and hand-painted artistry.
          </p>
        </div>

        <div className="nv-services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="nv-service-card">
              <div className="nv-service-media">
                <img src={service.image} alt={service.title} loading="lazy" />
                <span className="nv-service-price-pill">{service.price}</span>
              </div>

              <div className="nv-service-body">
                <span className="nv-service-sub">{service.subtitle}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul className="nv-service-highlights">
                  {service.highlights.map((hl) => (
                    <li key={hl}>
                      <CheckCircle2 size={14} />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="nv-service-foot">
                  <span className="nv-service-time">
                    <Clock size={14} />
                    {service.duration}
                  </span>
                  <button
                    type="button"
                    className="nv-discover-btn"
                    onClick={() => onBookService(service.title)}
                  >
                    Book Now <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
