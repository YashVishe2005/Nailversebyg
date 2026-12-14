import React, { useState } from 'react';
import { Eye, ShoppingBag, CalendarHeart, X } from 'lucide-react';
import { GALLERY_ITEMS, PRODUCTS } from '../data/catalog';
import './GallerySection.css';

const GALLERY_FILTERS = ['All', 'French Tips', 'Floral & 3D', 'Chrome & Foil', 'Collections'];

export default function GallerySection({ onSelectProduct, onBookDesign }) {
  const [filter, setFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const handleShopLook = (item) => {
    const matched = PRODUCTS.find((p) => p.id === item.productId);
    setLightboxItem(null);
    if (matched) onSelectProduct(matched);
  };

  return (
    <section id="gallery" className="nv-gallery section-pad">
      <div className="container">
        <div className="nv-section-head">
          <span className="eyebrow eyebrow-centered">Our Gallery</span>
          <h2 className="section-heading">
            Our Nail Art <span className="accent">Gallery</span>
          </h2>
          <p className="section-sub">
            Real studio sets and hand-painted clip-on boxes photographed fresh off our Kalyan studio
            desk. Click any look to inspect, shop, or book!
          </p>
        </div>

        <div className="nv-gallery-filters">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nv-cat-tab ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="nv-gallery-grid">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className={`nv-gallery-tile ${idx === 0 || idx === 3 ? 'is-featured' : ''}`}
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxItem(item);
                }
              }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <figcaption className="nv-gallery-overlay">
                <span className="nv-gal-tag">{item.type} · {item.shape}</span>
                <h4>{item.title}</h4>
                <span className="nv-gal-view">
                  <Eye size={14} /> Inspect Look
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="nv-modal-backdrop"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div className="nv-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="nv-modal-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
            >
              <X size={20} />
            </button>
            <div className="nv-lightbox-grid">
              <div className="nv-lightbox-img">
                <img src={lightboxItem.image} alt={lightboxItem.title} />
              </div>
              <div className="nv-lightbox-body">
                <span className="eyebrow">{lightboxItem.category}</span>
                <h3>{lightboxItem.title}</h3>
                <p className="nv-lightbox-meta">
                  {lightboxItem.type} · {lightboxItem.shape}
                </p>
                <p className="nv-lightbox-caption">{lightboxItem.caption}</p>
                <div className="nv-lightbox-actions">
                  <button
                    type="button"
                    className="btn-solid"
                    onClick={() => handleShopLook(lightboxItem)}
                  >
                    <ShoppingBag size={16} /> Shop as Clip-On Set
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => {
                      const title = lightboxItem.title;
                      setLightboxItem(null);
                      onBookDesign(`Studio Appointment: ${title}`);
                    }}
                  >
                    <CalendarHeart size={16} /> Book This in Studio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
