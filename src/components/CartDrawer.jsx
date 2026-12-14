import React, { useState } from 'react';
import {
  X,
  Trash2,
  ShoppingBag,
  Tag,
  Truck,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/catalog';
import { submitOrder } from '../lib/supabase';
import './CartDrawer.css';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoError, setPromoError] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('delivery');
  const [step, setStep] = useState('bag'); // 'bag' | 'checkout' | 'success'
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    city: STUDIO_INFO.serviceCities[0],
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoCode === 'GLOW20' ? Math.round(subtotal * 0.2) : 0;
  const afterDiscount = subtotal - discount;
  const shippingFee =
    items.length === 0 || deliveryMode === 'pickup' || afterDiscount >= 1499 ? 0 : 69;
  const grandTotal = afterDiscount + shippingFee;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'GLOW20') {
      onApplyPromo('GLOW20');
      setPromoError('');
    } else if (!code) {
      onApplyPromo('');
      setPromoError('');
    } else {
      setPromoError('Try code GLOW20 for 20% off your set!');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setOrderError('');
    setSubmitting(true);
    const stamp = Date.now().toString(36).toUpperCase().slice(-4);
    const rand = Math.floor(100 + Math.random() * 900);
    const orderId = `NVG-ORD-${stamp}${rand}`;

    try {
      await submitOrder({
        orderId,
        customer,
        deliveryMode,
        items,
        promoCode,
        subtotal,
        discount,
        shippingFee,
        grandTotal,
      });

      setPlacedOrder({
        orderId,
        customer: { ...customer },
        items: [...items],
        deliveryMode,
        grandTotal,
      });
      onClearCart();
      setStep('success');
    } catch (err) {
      setOrderError(err.message || 'Could not place your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseDrawer = () => {
    if (step === 'success') {
      setStep('bag');
      setPlacedOrder(null);
    }
    onClose();
  };

  const whatsappSummary = placedOrder
    ? encodeURIComponent(
        `Hi Nailversebyg! New Clip-On Order ${placedOrder.orderId}\n` +
          `Name: ${placedOrder.customer.name}\n` +
          `Phone: ${placedOrder.customer.phone}\n` +
          `Delivery: ${
            placedOrder.deliveryMode === 'pickup'
              ? 'Kalyan West Studio Pickup'
              : `${placedOrder.customer.city} — ${placedOrder.customer.address}`
          }\n` +
          `Items:\n` +
          placedOrder.items
            .map(
              (it) =>
                `- ${it.name} (${it.shape}, ${it.length}, Size ${it.size}) x${it.quantity}`
            )
            .join('\n') +
          `\nTotal: ₹${placedOrder.grandTotal}`
      )
    : '';

  return (
    <div className="nv-drawer-backdrop" onClick={handleCloseDrawer} role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <aside className="nv-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="nv-drawer-head">
          <div className="nv-drawer-title">
            {step === 'checkout' && (
              <button
                type="button"
                className="nv-back-btn"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <ShoppingBag size={19} />
            <h3>
              {step === 'bag' && `Your Nail Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Delivery & Checkout'}
              {step === 'success' && 'Order Confirmed!'}
            </h3>
          </div>
          <button
            type="button"
            className="nv-drawer-close"
            onClick={handleCloseDrawer}
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="nv-drawer-body">
          {step === 'success' && placedOrder ? (
            <div className="nv-order-success">
              <CheckCircle2 size={44} className="nv-order-check" />
              <span className="nv-booking-ref">{placedOrder.orderId}</span>
              <h4>Thank you, {placedOrder.customer.name}!</h4>
              <p>
                Your custom clip-on order totaling <strong>₹{placedOrder.grandTotal}</strong> is
                received. Our Kalyan studio artist will confirm dispatch or pickup timing shortly!
              </p>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappSummary}`}
                target="_blank"
                rel="noreferrer"
                className="btn-solid nv-wa-btn"
              >
                <MessageCircle size={17} /> Send Order Details on WhatsApp
              </a>
              <button type="button" className="btn-outline" onClick={handleCloseDrawer}>
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="nv-empty-bag">
              <ShoppingBag size={40} strokeWidth={1.3} />
              <h4>Your Nail Bag is Empty</h4>
              <p>
                Explore our hand-painted clip-on sets or design your own in the Custom Clip-On Lab!
              </p>
              <a href="#shop" className="btn-solid" onClick={handleCloseDrawer}>
                Shop Clip-On Nails
              </a>
            </div>
          ) : step === 'bag' ? (
            <>
              <div className="nv-free-ship-bar">
                <Truck size={15} />
                <span>
                  {afterDiscount >= 1499
                    ? 'Yay! You unlocked FREE Mumbai & Kalyan delivery!'
                    : `Add ₹${1499 - afterDiscount} more for free delivery across Mumbai`}
                </span>
              </div>

              <div className="nv-cart-items">
                {items.map((item) => (
                  <div key={item.cartItemId} className="nv-cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="nv-cart-item-info">
                      <div className="nv-cart-item-top">
                        <h4>{item.name}</h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="nv-cart-spec">
                        {item.shape} · {item.length} · Size {item.size}
                      </p>
                      {item.note && <p className="nv-cart-note">{item.note}</p>}

                      <div className="nv-cart-item-foot">
                        <div className="nv-mini-qty">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, item.quantity - 1)}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <strong>₹{item.price * item.quantity}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form className="nv-promo-box" onSubmit={handlePromoSubmit}>
                <Tag size={15} />
                <input
                  type="text"
                  placeholder="Promo code (try GLOW20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="submit">Apply</button>
              </form>
              {promoError && <p className="nv-promo-err">{promoError}</p>}

              <div className="nv-delivery-choice">
                <button
                  type="button"
                  className={deliveryMode === 'delivery' ? 'is-active' : ''}
                  onClick={() => setDeliveryMode('delivery')}
                >
                  Mumbai Home Delivery
                </button>
                <button
                  type="button"
                  className={deliveryMode === 'pickup' ? 'is-active' : ''}
                  onClick={() => setDeliveryMode('pickup')}
                >
                  Kalyan Studio Pickup (Free)
                </button>
              </div>
            </>
          ) : (
            <form id="nv-checkout-form" className="nv-checkout-form" onSubmit={handlePlaceOrder}>
              {orderError && (
                <div className="nv-form-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{orderError}</span>
                </div>
              )}
              <label className="nv-field">
                <span>Full Name *</span>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={customer.name}
                  onChange={(e) => setCustomer((p) => ({ ...p, name: e.target.value }))}
                />
              </label>

              <label className="nv-field">
                <span>WhatsApp Phone Number *</span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={customer.phone}
                  onChange={(e) => setCustomer((p) => ({ ...p, phone: e.target.value }))}
                />
              </label>

              {deliveryMode === 'delivery' && (
                <>
                  <label className="nv-field">
                    <span>City / Suburb *</span>
                    <select
                      value={customer.city}
                      onChange={(e) => setCustomer((p) => ({ ...p, city: e.target.value }))}
                    >
                      {STUDIO_INFO.serviceCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="nv-field">
                    <span>Full Delivery Address &amp; Pincode *</span>
                    <textarea
                      rows="3"
                      required
                      placeholder="Flat / Wing, Building, Landmark, Pincode..."
                      value={customer.address}
                      onChange={(e) => setCustomer((p) => ({ ...p, address: e.target.value }))}
                    />
                  </label>
                </>
              )}

              {deliveryMode === 'pickup' && (
                <div className="nv-pickup-box">
                  <strong>Pickup Location:</strong>
                  <p>{STUDIO_INFO.address}</p>
                </div>
              )}
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'success' && (
          <div className="nv-drawer-foot">
            <div className="nv-totals">
              <div>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="nv-discount-line">
                  <span>Promo (GLOW20 - 20%)</span>
                  <span>−₹{discount}</span>
                </div>
              )}
              <div>
                <span>{deliveryMode === 'pickup' ? 'Kalyan Studio Pickup' : 'Shipping'}</span>
                <span>{shippingFee === 0 ? 'Free' : `₹${shippingFee}`}</span>
              </div>
              <div className="nv-grand-total">
                <strong>Total</strong>
                <strong>₹{grandTotal}</strong>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                className="btn-solid nv-checkout-btn"
                onClick={() => setStep('checkout')}
              >
                Proceed to Checkout · ₹{grandTotal}
              </button>
            ) : (
              <button
                type="submit"
                form="nv-checkout-form"
                className="btn-solid nv-checkout-btn"
                disabled={submitting}
              >
                {submitting ? 'Saving Order...' : `Place Order · ₹${grandTotal}`}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
