import React, { useState } from 'react';
import { ShoppingBag, Search, Sparkles, MapPin, Award, CheckCircle2, Star, Mail, Instagram, AlignJustify, HelpCircle, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { ProductCategory, Product, CartItem, Order, Review } from './types';
import { products, reviews, initialOrders } from './data';

// Component Imports
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CustomSlipperBuilder from './components/CustomSlipperBuilder';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import HomeView from './components/HomeView';
import ComingSoonView from './components/ComingSoonView';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'builder' | 'tracker' | 'about' | 'coming-soon'>('home');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  
  // Modals / Drawer toggles
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Interactive Search queries
  const [searchQuery, setSearchQuery] = useState('');
  
  // Newsletter signup state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Cart operations helpers
  const handleAddToCart = (itemToAdd: CartItem) => {
    setCartItems((prevItems) => {
      // For standard products, check if exactly matching item exists
      if (itemToAdd.product) {
        const existingIdx = prevItems.findIndex(
          (p) => 
            p.product?.id === itemToAdd.product?.id && 
            p.selectedColor === itemToAdd.selectedColor && 
            p.selectedSize === itemToAdd.selectedSize
        );
        if (existingIdx > -1) {
          const newItems = [...prevItems];
          newItems[existingIdx].quantity += itemToAdd.quantity;
          return newItems;
        }
      }
      // For bespoke items or new items, append cleanly
      return [...prevItems, itemToAdd];
    });
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleOrderSuccess = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Filter products by category & search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.materials.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  // Calculate currency string formatting
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSubscribed(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans flex flex-col justify-between selection:bg-[#C68E65] selection:text-white" id="applet-viewport">
      
      {/* 1. Navbar & Header Controls */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Main Workspaces Switcher */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="animate-fade-in pb-16">
            <HomeView
              setActiveTab={setActiveTab}
              setSelectedCategory={setSelectedCategory}
              products={products}
              onOpenProductDetails={setSelectedProduct}
            />
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="animate-fade-in space-y-12">
            
            {/* Visual Hero Intro Banner */}
            <HeroSection setActiveTab={setActiveTab} />

            {/* Core Product Catalog Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="shop-catalog-anchor">
              
              {/* Filter controls & Search segment bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-neutral-100">
                
                {/* Visual Tab Category List */}
                <div className="flex gap-2 bg-neutral-100 py-1 px-1.5 rounded-full self-start" id="catalog-tab-filters">
                  {[
                    { label: 'All Footwear', val: 'all' as const },
                    { label: 'Slides', val: 'slides' as const },
                    { label: 'Sandals', val: 'sandals' as const },
                    { label: 'Flat Slippers', val: 'flat-slippers' as const },
                    { label: 'Platform Slippers', val: 'platform-slippers' as const },
                  ].map((cat) => (
                    <button
                      key={cat.val}
                      onClick={() => setSelectedCategory(cat.val)}
                      className={`px-4.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-200 ${
                        selectedCategory === cat.val
                          ? 'bg-white text-neutral-900 font-bold shadow-xs'
                          : 'text-neutral-500 hover:text-neutral-950 font-medium'
                      }`}
                      id={`tab-filter-${cat.val}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Sub-search layout */}
                <div className="relative w-full md:max-w-xs">
                  <span className="absolute inset-y-0 left-3 flex items-center text-neutral-400 pointer-events-none">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="Search leathers, slides, loafers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 rounded-full focus:outline-none text-xs placeholder-neutral-400"
                    id="catalog-search-input"
                  />
                </div>
              </div>

              {/* Grid Product Cards */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-16 space-y-3" id="catalog-no-results">
                  <span className="text-3xl">👡</span>
                  <h3 className="font-serif text-lg font-bold text-neutral-800">No Footwear Matches</h3>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Try entering different finishes like "leather", "suede", or reset your selected category filter.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-mono font-bold uppercase underline text-[#C68E65] hover:text-neutral-900"
                  >
                    Reset all Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="product-grid-container">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onOpenDetails={setSelectedProduct}
                      onOpenCustomizer={() => setActiveTab('builder')}
                    />
                  ))}
                </div>
              )}

              {/* Bespoke Ribbon Banner promoting Custom builder */}
              <div className="bg-[#1C1C1D] text-white rounded-3xl p-8 sm:p-12 overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-8 mt-16" id="bespoke-banner">
                <div className="space-y-3 max-w-xl text-center md:text-left">
                  <span className="text-xs font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block flex items-center justify-center md:justify-start gap-1.5">
                    <Sparkles size={11} className="animate-pulse" /> BESPOKE DIGITAL ENGRAVER
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Custom Monogram Slippers
                  </h2>
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                    Build slides tailored to your style using our real-time 3D Slipped simulator. Pick strap types, gold foil initial stampers, insole shapes, and outsoles.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setActiveTab('builder')}
                    className="bg-[#C68E65] hover:bg-neutral-100 hover:text-neutral-900 text-white font-mono text-xs tracking-widest font-bold py-3.5 px-6 rounded-xl uppercase transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    Open Design Studio <ArrowRight size={13} strokeWidth={2.5} />
                  </button>
                </div>

                {/* Elegant subtle background watermark */}
                <span className="absolute -right-16 -bottom-16 opacity-5 font-serif text-[180px] pointer-events-none select-none tracking-tighter">
                  JSW
                </span>
              </div>

              {/* 3. Customer Testimonials Reviews section */}
              <div className="pt-8 space-y-6" id="reviews-section">
                <div className="text-center max-w-md mx-auto space-y-1">
                  <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-widest font-bold block">
                    Verified Purchase Stories
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    Pure Step-In Cozy Comfort
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="p-5.5 rounded-2xl bg-[#FAF9F6] border border-neutral-100 flex flex-col justify-between h-full shadow-xs">
                      <div className="space-y-3">
                        {/* Star rating icons */}
                        <div className="flex gap-0.5 text-[#C68E65]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={13} fill="currentColor" stroke="none" />
                          ))}
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed font-sans italic">
                          "{rev.text}"
                        </p>
                      </div>
                      <div className="pt-3 mt-4 border-t border-neutral-200/50 flex justify-between items-center text-[10px] font-mono">
                        <div>
                          <span className="font-bold text-neutral-800 block">{rev.author}</span>
                          <span className="text-neutral-400 block">{rev.location}</span>
                        </div>
                        <span className="text-neutral-450 bg-white px-2 py-0.5 rounded-md border border-neutral-150">
                          {rev.productName}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Builder View */}
        {activeTab === 'builder' && (
          <div className="animate-fade-in">
            <CustomSlipperBuilder
              onAddToCart={handleAddToCart}
              setActiveTab={setActiveTab}
            />
          </div>
        )}

        {/* Order Tracker View */}
        {activeTab === 'tracker' && (
          <div className="animate-fade-in">
            <OrderTracker 
              orders={orders} 
              onUpdateOrder={(updated) => setOrders((prev) => prev.map((o) => o.id === updated.id ? updated : o))}
            />
          </div>
        )}

        {/* Story / About View */}
        {activeTab === 'about' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-12" id="about-story-page">
            
            {/* Split Heritage section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-5">
                <span className="text-xs font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
                  Artisanal Heritage Workshop
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-snug">
                  The Story Behind Just Simple Wears
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-sans">
                  Founded with a vision to build pure, authentic minimal designs, Just Simple Wears honors local shoemaking expertise right in the heart of Nigeria.
                </p>
                <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-sans">
                  Every slipper, sandal, and mule loafer we tailor is crafted individual by eye and hand on the cutting benches. No mass factory conveyor belts, no low-grade synthetics — we work exclusively with handpicked top-grain calfskin and breathable natural lining materials ensuring longevity and luxurious step-ins.
                </p>
                
                <div className="pt-3 flex gap-2.5">
                  <div className="border-l-4 border-[#C68E65] pl-4.5 space-y-1 py-1.5">
                    <span className="font-mono text-xl font-bold block text-neutral-900">100%</span>
                    <span className="text-[10px] font-mono text-neutral-400 block uppercase">Local Nigerian Sourcing</span>
                  </div>
                  <div className="border-l-4 border-[#C68E65] pl-4.5 space-y-1 py-1.5 ml-6">
                    <span className="font-mono text-xl font-bold block text-neutral-900">4.9 ★</span>
                    <span className="text-[10px] font-mono text-neutral-400 block uppercase">Average Customer Rating</span>
                  </div>
                </div>
              </div>

              {/* Story Portrait Panel */}
              <div className="relative aspect-square md:aspect-3/4 rounded-2xl overflow-hidden shadow-xl border border-neutral-100 bg-[#FAF9F6]">
                <img
                  src="/src/assets/images/women_fashion_slides_1779460133875.png"
                  alt="Crafting premium footwear slides"
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Core Values Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-150-100">
              <div className="p-5.5 rounded-2xl bg-[#FAF9F6]/60 border border-neutral-100 space-y-2">
                <div className="bg-[#C68E65]/10 text-[#C68E65] w-9 h-9 rounded-lg flex items-center justify-center p-1"><ShieldCheck size={18} /></div>
                <h4 className="font-bold text-sm text-neutral-900 font-serif">Genuine Material Sourcing</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">We source and hand-inspect double-stitched espresso pull-up leather and Italian calf suede.</p>
              </div>
              <div className="p-5.5 rounded-2xl bg-[#FAF9F6]/60 border border-neutral-100 space-y-2">
                <div className="bg-[#C68E65]/10 text-[#C68E65] w-9 h-9 rounded-lg flex items-center justify-center p-1"><Star size={18} fill="currentColor" /></div>
                <h4 className="font-bold text-sm text-neutral-900 font-serif">Anatomically Cushioned</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">Contoured kork-beds adapt perfectly to your foot arches over several wears.</p>
              </div>
              <div className="p-5.5 rounded-2xl bg-[#FAF9F6]/60 border border-neutral-100 space-y-2">
                <div className="bg-[#C68E65]/10 text-[#C68E65] w-9 h-9 rounded-lg flex items-center justify-center p-1"><Sparkles size={18} /></div>
                <h4 className="font-bold text-sm text-neutral-900 font-serif">Secure Local Deliveries</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">Integrated tracking linking directly to GIG Logistics for express deliveries across Nigeria.</p>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'coming-soon' && (
          <div className="animate-fade-in pb-16">
            <ComingSoonView setActiveTab={setActiveTab} />
          </div>
        )}
      </main>

      {/* 4. Footer & Newsletter Fields */}
      <footer className="bg-[#1C1C1D] text-white border-t border-neutral-800" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Column A: Logo, desc, social links */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-white block">
              Just Simple Wears.
            </span>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Tailored footwear and slides crafted with premium leather in Nigeria. Celebrating minimal aesthetics and durable, custom-designed step-ins.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-[#C68E65] transition-colors" aria-label="Visit Instagram page">
                <Instagram size={18} />
              </a>
              <span className="text-xs font-mono text-neutral-500 mt-0.5">@justsimplewears</span>
            </div>
          </div>

          {/* Column B: Links Navigation */}
          <div className="md:col-span-3 space-y-3.5">
            <span className="text-[10px] font-mono font-bold text-neutral-450 uppercase tracking-widest block text-neutral-400">
              Platform Sections
            </span>
            <div className="flex flex-col space-y-2 text-xs text-neutral-400">
              <button onClick={() => { setActiveTab('shop'); setSelectedCategory('all'); }} className="text-left hover:text-white transition-colors">Catalog Shop</button>
              <button onClick={() => setActiveTab('builder')} className="text-left hover:text-white transition-colors">Bespoke Slides Studio</button>
              <button onClick={() => setActiveTab('tracker')} className="text-left hover:text-white transition-colors">Track Your Order Status</button>
              <button onClick={() => setActiveTab('about')} className="text-left hover:text-white transition-colors">The Artisan Workshop Story</button>
            </div>
          </div>

          {/* Column C: Newsletter signups */}
          <div className="md:col-span-4 space-y-3.5">
            <span className="text-[10px] font-mono font-bold text-neutral-450 uppercase tracking-widest block text-neutral-400">
              Join Our Newsletter List
            </span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe to receive updates on handcrafting cycles, limited drop releases, and seasonal leather swatches.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-1" id="newsletter-form">
              <input
                type="email"
                required
                placeholder="E.g. email@gmail.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-3.5 py-2 text-xs bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-[#C68E65] placeholder-neutral-500 font-mono"
                id="newsletter-email-input"
              />
              <button
                type="submit"
                className="bg-[#C68E65] hover:bg-white hover:text-neutral-900 text-white py-2 px-4 rounded-lg font-mono text-[10.5px] font-bold tracking-wider uppercase transition-colors shrink-0"
              >
                Join
              </button>
            </form>

            {newsletterSubscribed && (
              <span className="text-[11px] text-[#C68E65] font-mono block animate-pulse">
                ✓ Successfully subscribed! Check your inbox for dropping soon alerts.
              </span>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="bg-[#151516] border-t border-neutral-800/60 py-4.5 px-4 sm:px-8 text-center text-neutral-505 text-[10.5px] font-mono tracking-wider flex flex-col sm:flex-row sm:justify-between items-center text-neutral-400 gap-2 justify-center">
          <span>&copy; {new Date().getFullYear()} Just Simple Wears Boutique. All Rights Reserved.</span>
        </div>
      </footer>

      {/* 5. Drawers / Modals Renderers */}
      
      {/* Product Detail overlay panel */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Shopping Cart Slider */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Wizard Overlay */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={handleOrderSuccess}
        onClearCart={handleClearCart}
        setActiveTab={setActiveTab}
      />

    </div>
  );
}
