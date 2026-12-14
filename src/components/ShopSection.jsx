import React, { useState, useMemo } from 'react';
import { Star, ShoppingBag, SlidersHorizontal, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import './ShopSection.css';

const CATEGORIES = ['All Sets', 'French & Minimal', 'Floral & Coquette', 'Bold & Chrome', 'Custom Sets'];

export default function ShopSection({ onSelectProduct, onQuickAdd }) {
  const [activeCategory, setActiveCategory] = useState('All Sets');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let list =
      activeCategory === 'All Sets'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, sortBy]);

  return (
    <section id="shop" className="nv-shop section-pad">
      <div className="container">
        <div className="nv-section-head">
          <span className="eyebrow eyebrow-centered">Online Clip-On Shop</span>
          <h2 className="section-heading">
            Ready-to-Wear &amp; <span className="accent">Hand-Painted</span> Sets
          </h2>
          <p className="section-sub">
            Reusable salon soft-gel clip-on nails shipped across Kalyan, Thane, Navi Mumbai &amp;
            Mumbai. Every box includes glue, jelly tabs, prep kit &amp; a clear travel case.
          </p>
        </div>

        <div className="nv-shop-toolbar">
          <div className="nv-category-tabs" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`nv-cat-tab ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="nv-sort-wrap">
            <SlidersHorizontal size={15} />
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="nv-product-grid">
          {filteredProducts.map((product) => {
            const discountPct = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );

            return (
              <article key={product.id} className="nv-product-card">
                <div
                  className="nv-product-img-wrap"
                  onClick={() => onSelectProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProduct(product);
                    }
                  }}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="nv-product-badge">{product.badge}</span>
                  {discountPct > 0 && (
                    <span className="nv-product-save">-{discountPct}%</span>
                  )}
                  <span className="nv-product-hover-cta">
                    <Sparkles size={14} /> Customize Shape &amp; Size
                  </span>
                </div>

                <div className="nv-product-info">
                  <div className="nv-product-meta">
                    <span className="nv-product-cat">{product.category}</span>
                    <span className="nv-product-rating">
                      <Star size={13} fill="#9d4359" stroke="#9d4359" />
                      {product.rating} ({product.reviewsCount})
                    </span>
                  </div>

                  <h3
                    className="nv-product-title"
                    onClick={() => onSelectProduct(product)}
                  >
                    {product.name}
                  </h3>
                  <p className="nv-product-tagline">{product.tagline}</p>

                  <div className="nv-vibe-tags">
                    {product.vibeTags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="nv-product-bottom">
                    <div className="nv-price-block">
                      <strong className="nv-price">₹{product.price}</strong>
                      <span className="nv-price-old">₹{product.originalPrice}</span>
                    </div>

                    <div className="nv-product-btns">
                      <button
                        type="button"
                        className="nv-btn-details"
                        onClick={() => onSelectProduct(product)}
                      >
                        Customize
                      </button>
                      <button
                        type="button"
                        className="nv-btn-add"
                        onClick={() => onQuickAdd(product)}
                        aria-label={`Quick add ${product.name} to bag`}
                      >
                        <ShoppingBag size={15} />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
