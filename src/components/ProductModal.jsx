import React, { useState, useEffect } from 'react';
import { X, Check, Ruler, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { NAIL_SHAPES, SIZE_PRESETS } from '../data/catalog';
import './ProductModal.css';

const LENGTHS = ['Short', 'Medium', 'Long'];

export function NailShapeIcon({ shapeId }) {
  const paths = {
    'short-oval': 'M10 38 V16 C10 7 26 7 26 16 V38 Z',
    almond: 'M10 38 V20 C10 10 18 4 18 4 C18 4 26 10 26 20 V38 Z',
    coffin: 'M9 38 L12 6 H24 L27 38 Z',
    stiletto: 'M10 38 L18 3 L26 38 Z',
    squoval: 'M10 38 V12 C10 8 13 7 18 7 C23 7 26 8 26 12 V38 Z',
    square: 'M10 38 V7 H26 V38 Z',
  };
  return (
    <svg viewBox="0 0 36 42" className="nv-shape-svg" aria-hidden="true">
      <path d={paths[shapeId] || paths.almond} />
    </svg>
  );
}

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [activeImage, setActiveImage] = useState('');
  const [shape, setShape] = useState('almond');
  const [length, setLength] = useState('Medium');
  const [size, setSize] = useState('M');
  const [customMm, setCustomMm] = useState({
    thumb: '16',
    index: '13',
    middle: '14',
    ring: '13',
    pinky: '10',
  });
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setShape(product.defaultShape || 'almond');
      setLength('Medium');
      setSize('M');
      setNote('');
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const selectedSizeObj = SIZE_PRESETS.find((s) => s.id === size);
  const shapeName = NAIL_SHAPES.find((s) => s.id === shape)?.name || shape;

  const handleSubmit = (e) => {
    e.preventDefault();
    const customLabel =
      size === 'CUSTOM'
        ? `Custom (${customMm.thumb}/${customMm.index}/${customMm.middle}/${customMm.ring}/${customMm.pinky} mm)`
        : size;

    onAddToCart({
      cartItemId: `${product.id}-${shape}-${length}-${customLabel}-${note}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      shape: shapeName,
      length,
      size: customLabel,
      note: note.trim(),
      quantity: qty,
    });
    onClose();
  };

  return (
    <div className="nv-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="nv-modal-card nv-product-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="nv-modal-close" onClick={onClose} aria-label="Close product modal">
          <X size={20} />
        </button>

        <div className="nv-pm-grid">
          <div className="nv-pm-media">
            <div className="nv-pm-main-img">
              <img src={activeImage || product.image} alt={product.name} />
              <span className="nv-pm-badge">{product.badge}</span>
            </div>
            {product.galleryImages?.length > 1 && (
              <div className="nv-pm-thumbs">
                {product.galleryImages.map((img) => (
                  <button
                    key={img}
                    type="button"
                    className={`nv-pm-thumb ${activeImage === img ? 'is-active' : ''}`}
                    onClick={() => setActiveImage(img)}
                  >
                    <img src={img} alt="Alternate view" />
                  </button>
                ))}
              </div>
            )}

            <div className="nv-pm-inbox">
              <h4>Included in Your Box</h4>
              <ul>
                {product.inTheBox.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form className="nv-pm-form" onSubmit={handleSubmit}>
            <div className="nv-pm-top-meta">
              <span>{product.category}</span>
              <span className="nv-pm-stars">
                <Star size={14} fill="#9d4359" stroke="#9d4359" /> {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            <h2>{product.name}</h2>
            <div className="nv-pm-price-row">
              <strong>₹{product.price}</strong>
              <span className="nv-pm-old">₹{product.originalPrice}</span>
              <span className="nv-pm-wear">{product.wearTime}</span>
            </div>

            <p className="nv-pm-desc">{product.description}</p>

            {/* Shape Picker */}
            <div className="nv-pm-group">
              <label>1. Choose Nail Shape</label>
              <div className="nv-shape-pills">
                {NAIL_SHAPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`nv-shape-btn ${shape === s.id ? 'is-active' : ''}`}
                    onClick={() => setShape(s.id)}
                  >
                    <NailShapeIcon shapeId={s.id} />
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Length Picker */}
            <div className="nv-pm-group">
              <label>2. Select Length</label>
              <div className="nv-option-row">
                {LENGTHS.map((len) => (
                  <button
                    key={len}
                    type="button"
                    className={`nv-chip-btn ${length === len ? 'is-active' : ''}`}
                    onClick={() => setLength(len)}
                  >
                    {len}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="nv-pm-group">
              <div className="nv-label-row">
                <label>3. Select Size Preset</label>
                <button
                  type="button"
                  className="nv-guide-toggle"
                  onClick={() => setShowGuide((g) => !g)}
                >
                  <Ruler size={14} /> {showGuide ? 'Hide Sizing Guide' : 'How to Measure?'}
                </button>
              </div>

              {showGuide && (
                <div className="nv-sizing-box">
                  Place clear tape over the widest part of each nail bed, mark both edges with a pen,
                  and measure the distance in millimeters (mm) with a ruler.
                </div>
              )}

              <div className="nv-option-row">
                {SIZE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`nv-chip-btn ${size === preset.id ? 'is-active' : ''}`}
                    onClick={() => setSize(preset.id)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <small className="nv-size-hint">{selectedSizeObj?.widths}</small>

              {size === 'CUSTOM' && (
                <div className="nv-custom-mm-grid">
                  {Object.entries(customMm).map(([finger, val]) => (
                    <label key={finger}>
                      <span>{finger} (mm)</span>
                      <input
                        type="number"
                        min="6"
                        max="22"
                        value={val}
                        onChange={(e) =>
                          setCustomMm((prev) => ({ ...prev, [finger]: e.target.value }))
                        }
                        required
                      />
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Custom Note */}
            <div className="nv-pm-group">
              <label htmlFor="pm-note">
                <Sparkles size={13} /> Optional Customization Note
              </label>
              <input
                id="pm-note"
                type="text"
                className="nv-pm-input"
                placeholder="e.g., Swap burgundy for emerald green, matte finish, or add tiny pearls"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <div className="nv-pm-submit-row">
              <div className="nv-qty-control">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button type="submit" className="btn-solid nv-pm-add-btn">
                <ShoppingBag size={17} />
                Add to Bag · ₹{product.price * qty}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
