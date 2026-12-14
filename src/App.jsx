import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseAndOffer from './components/WhyChooseAndOffer';
import ShopSection from './components/ShopSection';
import CustomLabSection from './components/CustomLabSection';
import GallerySection from './components/GallerySection';
import BookingSection from './components/BookingSection';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import { NAIL_SHAPES } from './data/catalog';

const STORAGE_KEY = 'nailversebyg_bag_v1';

export default function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [promoCode, setPromoCode] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota issues
    }
  }, [cartItems]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleAddToCart = (newItem) => {
    setCartItems((prev) => {
      const existing = prev.find((it) => it.cartItemId === newItem.cartItemId);
      if (existing) {
        return prev.map((it) =>
          it.cartItemId === newItem.cartItemId
            ? { ...it, quantity: it.quantity + newItem.quantity }
            : it
        );
      }
      return [...prev, newItem];
    });
    showToast(`Added "${newItem.name}" to your Nail Bag`);
    setCartOpen(true);
  };

  const handleQuickAdd = (product) => {
    const shapeLabel =
      NAIL_SHAPES.find((s) => s.id === product.defaultShape)?.name || 'Almond';
    handleAddToCart({
      cartItemId: `${product.id}-${product.defaultShape}-Medium-M-`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      shape: shapeLabel,
      length: 'Medium',
      size: 'M',
      note: '',
      quantity: 1,
    });
  };

  const handleUpdateQty = (cartItemId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((it) => it.cartItemId !== cartItemId));
      return;
    }
    setCartItems((prev) =>
      prev.map((it) => (it.cartItemId === cartItemId ? { ...it, quantity: nextQty } : it))
    );
  };

  const handleRemoveItem = (cartItemId) => {
    setCartItems((prev) => prev.filter((it) => it.cartItemId !== cartItemId));
  };

  const handleOpenBooking = (serviceTitle = '') => {
    if (serviceTitle) setPreselectedService(serviceTitle);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="nv-app">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <AboutSection />
        <ServicesSection onBookService={handleOpenBooking} />
        <WhyChooseAndOffer
          onApplyPromo={(code) => {
            setPromoCode(code);
            showToast('Promo code GLOW20 (20% off) applied to your Nail Bag!');
          }}
        />
        <ShopSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleQuickAdd}
        />
        <CustomLabSection onAddToCart={handleAddToCart} />
        <GallerySection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onBookDesign={handleOpenBooking}
        />
        <BookingSection preselectedService={preselectedService} />
        <TestimonialsAndFaq />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '22px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#191315',
            color: '#fff',
            padding: '11px 20px',
            borderRadius: '999px',
            fontSize: '0.84rem',
            fontWeight: 500,
            zIndex: 140,
            boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
          }}
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
