import React, { useState } from 'react';
import { Sparkles, ShoppingBag, Check } from 'lucide-react';
import { NAIL_SHAPES, SIZE_PRESETS } from '../data/catalog';
import { NailShapeIcon } from './ProductModal';
import './CustomLabSection.css';

const PALETTES = [
  {
    id: 'burgundy-bloom',
    name: 'Burgundy Bloom',
    base: 'linear-gradient(180deg, #6d192a 0%, #e7cfc8 44%, #d6b6ac 100%)',
    tipColor: '#6d192a',
    accentColor: '#d4af37',
    vibe: 'Deep wine tips + floral pearl',
  },
  {
    id: 'ivory-gold',
    name: 'Ivory & Gold Chrome',
    base: 'linear-gradient(180deg, #faf7f2 0%, #faf7f2 28%, #c79f49 31%, #e5c6b6 34%, #dcbaa9 100%)',
    tipColor: '#faf7f2',
    accentColor: '#c79f49',
    vibe: 'Clean French + molten gold line',
  },
  {
    id: 'rosewater-coquette',
    name: 'Rosewater Coquette',
    base: 'linear-gradient(180deg, #8b1e34 0%, #f5cbd5 38%, #f2bbc8 100%)',
    tipColor: '#8b1e34',
    accentColor: '#f8e6ec',
    vibe: 'Baby-pink jelly + cherry dots',
  },
  {
    id: 'espresso-croc',
    name: 'Espresso Croc',
    base: 'linear-gradient(180deg, #2d1812 0%, #5b382a 55%, #3b2016 100%)',
    tipColor: '#2d1812',
    accentColor: '#b78968',
    vibe: 'Rich mocha tortoise glaze',
  },
  {
    id: 'champagne-aura',
    name: 'Champagne Shimmer',
    base: 'radial-gradient(circle at 50% 22%, #e6be6c 0%, #ebd1c4 52%, #dfbdae 100%)',
    tipColor: '#e6be6c',
    accentColor: '#fff5e0',
    vibe: 'Blush nude + 24k foil sparkle',
  },
];

const ADDONS = [
  { id: 'charms', label: '3D Pearls, Bows & Molten Chrome', price: 150 },
  { id: 'extrakit', label: 'Extra Prep Kit + Brush-On Glue', price: 99 },
  { id: 'rush', label: 'Express 48hr Dispatch (Kalyan/Mumbai)', price: 199 },
];

export default function CustomLabSection({ onAddToCart }) {
  const [shape, setShape] = useState('almond');
  const [length, setLength] = useState('Medium');
  const [paletteId, setPaletteId] = useState('burgundy-bloom');
  const [size, setSize] = useState('M');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [inspoText, setInspoText] = useState('');
  const [addedFlash, setAddedFlash] = useState(false);

  const activePalette = PALETTES.find((p) => p.id === paletteId) || PALETTES[0];
  const activeShape = NAIL_SHAPES.find((s) => s.id === shape) || NAIL_SHAPES[1];

  const basePrice = length === 'Long' ? 1149 : length === 'Medium' ? 999 : 899;
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const totalPrice = basePrice + addonsTotal;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustom = () => {
    const addonNames = selectedAddons
      .map((id) => ADDONS.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const noteParts = [`Palette: ${activePalette.name}`];
    if (addonNames) noteParts.push(`Add-ons: ${addonNames}`);
    if (inspoText.trim()) noteParts.push(`Note: ${inspoText.trim()}`);

    onAddToCart({
      cartItemId: `custom-${shape}-${length}-${paletteId}-${size}-${addonNames}-${inspoText}`,
      productId: 'bespoke-custom-clipon',
      name: `Custom Clip-On (${activePalette.name})`,
      price: totalPrice,
      image: '/images/luxury-collection-quartet.jpg',
      shape: activeShape.name,
      length,
      size,
      note: noteParts.join(' · '),
      quantity: 1,
    });

    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 2200);
  };

  return (
    <section id="customizer" className="nv-custom-lab section-pad">
      <div className="container">
        <div className="nv-section-head">
          <span className="eyebrow eyebrow-centered">Custom Clip-On Lab</span>
          <h2 className="section-heading">
            Design Your Own <span className="accent">Dream Set</span>
          </h2>
          <p className="section-sub">
            Pick your nail silhouette, length, vibe palette, and custom add-ons—hand-painted to
            order in our Kalyan studio and delivered across Mumbai.
          </p>
        </div>

        <div className="nv-lab-card">
          {/* Live Interactive 5-Nail Preview */}
          <div className="nv-lab-preview">
            <div className="nv-preview-badge">
              <Sparkles size={13} /> Live Nail Preview
            </div>

            <div className={`nv-five-nails shape-${shape} len-${length.toLowerCase()}`}>
              {[0.78, 0.94, 1, 0.92, 0.72].map((scale, i) => (
                <div
                  key={i}
                  className="nv-preview-nail-wrap"
                  style={{ '--nail-scale': scale }}
                >
                  <div
                    className="nv-preview-nail"
                    style={{ background: activePalette.base }}
                  >
                    <span className="nv-nail-gloss" />
                    {selectedAddons.includes('charms') && i === 2 && (
                      <span
                        className="nv-nail-charm"
                        style={{ background: activePalette.accentColor }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="nv-preview-summary">
              <div>
                <strong>{activePalette.name}</strong>
                <span>
                  {activeShape.name} · {length} · Size {size}
                </span>
              </div>
              <div className="nv-preview-price">₹{totalPrice}</div>
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="nv-lab-controls">
            <div className="nv-lab-block">
              <label>1. Pick Nail Shape</label>
              <div className="nv-lab-shapes">
                {NAIL_SHAPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`nv-lab-shape-btn ${shape === s.id ? 'is-active' : ''}`}
                    onClick={() => setShape(s.id)}
                  >
                    <NailShapeIcon shapeId={s.id} />
                    <strong>{s.name}</strong>
                    <small>{s.vibe}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="nv-lab-row-2">
              <div className="nv-lab-block">
                <label>2. Nail Length</label>
                <div className="nv-option-row">
                  {['Short', 'Medium', 'Long'].map((len) => (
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

              <div className="nv-lab-block">
                <label>3. Fit Size</label>
                <div className="nv-option-row">
                  {SIZE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`nv-chip-btn ${size === p.id ? 'is-active' : ''}`}
                      onClick={() => setSize(p.id)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="nv-lab-block">
              <label>4. Select Aesthetic Palette</label>
              <div className="nv-palette-row">
                {PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    className={`nv-palette-btn ${paletteId === pal.id ? 'is-active' : ''}`}
                    onClick={() => setPaletteId(pal.id)}
                  >
                    <span className="nv-palette-swatch" style={{ background: pal.base }} />
                    <div>
                      <strong>{pal.name}</strong>
                      <small>{pal.vibe}</small>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="nv-lab-block">
              <label>5. Optional Add-Ons</label>
              <div className="nv-addons-row">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      className={`nv-addon-pill ${active ? 'is-active' : ''}`}
                      onClick={() => toggleAddon(addon.id)}
                    >
                      <span>{addon.label}</span>
                      <strong>+₹{addon.price}</strong>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="nv-lab-block">
              <label htmlFor="custom-inspo">6. Outfit Color or Pinterest Vibe Note</label>
              <input
                id="custom-inspo"
                type="text"
                className="nv-pm-input"
                placeholder="e.g., Match pastel lavender lehenga, add tiny initial 'G' on ring finger..."
                value={inspoText}
                onChange={(e) => setInspoText(e.target.value)}
              />
            </div>

            <button type="button" className="btn-solid nv-lab-submit" onClick={handleAddCustom}>
              {addedFlash ? (
                <>
                  <Check size={17} /> Added Custom Set to Your Bag!
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Add Custom Set to Bag · ₹{totalPrice}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
