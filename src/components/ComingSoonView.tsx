import React, { useState } from 'react';
import { ArrowLeft, Mail, Bell, Sparkles, Shirt, Footprints, Landmark } from 'lucide-react';

interface ComingSoonViewProps {
  setActiveTab: (tab: 'home' | 'shop' | 'builder' | 'tracker' | 'about') => void;
}

export default function ComingSoonView({ setActiveTab }: ComingSoonViewProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [bellNotifiedItem, setBellNotifiedItem] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3500);
    }
  };

  const comingSoonItems = [
    {
      title: 'Handcrafted Premium Sneakers',
      category: 'FOOTWEAR EXTENSION',
      description: 'Hand-lasted low-top court sneakers made from Italian Vachetta leather & breathable cotton mesh. Seamlessly combining structured street style and artisanal heritage.',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&auto=format&fit=crop',
      badge: 'Dropping Q3 2026'
    },
    {
      title: 'Resort Linen Shirts & Shorts',
      category: 'APPAREL CAPSULE',
      description: 'Preserving the art of comfortable, lightweight summer structures. Relaxed short-sleeve flax utilities paired with wide-leg drawstring pants.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop',
      badge: 'In Development'
    },
    {
      title: 'Coastal Canvas Totes & Caps',
      category: 'ACCESSORIES',
      description: 'Our first travel capsule featuring brass hooks, water-repellent thick organic cotton canvas, and vegetable-tanned leather accents.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      badge: 'In Prototype Stage'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-16 animate-fade-in" id="coming-soon-root">
      {/* Return to home header */}
      <div className="flex items-center justify-between border-b border-neutral-100 pb-5">
        <button
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C68E65] hover:text-neutral-900 transition-colors uppercase tracking-wider"
          id="back-from-soon"
        >
          <ArrowLeft size={14} /> Back to Workshop Home
        </button>
        <span className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase">
          COMING SOON RELEASES
        </span>
      </div>

      {/* Main Hero Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#C68E65] uppercase tracking-[0.25em] bg-[#F9F6F0] border border-[#E6DEC9] py-1.5 px-4 rounded-full shadow-xs">
          <Sparkles size={11} className="text-[#C68E65] animate-pulse" />
          The Next Chapters
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight leading-none">
          Fresh Collections<br />
          <span className="italic font-light text-[#C68E65]">Coming Soon</span>
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-md mx-auto">
          Currently, we are focusing 100% of our production on ready-made and custom hand-stamped platform slippers and sandals. Submit your email below to receive instant notifications when our sneaker and apparel lines launch.
        </p>

        {/* Exclusive waitlist email opt-in */}
        <div className="bg-[#FAF9F6] border border-neutral-150-100 p-6 rounded-2xl max-w-md mx-auto shadow-xs mt-6">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="text-[10px] font-mono text-neutral-400 block uppercase tracking-wider font-bold">
              SUBSCRIBE FOR EXCLUSIVE DROP ANNOUNCEMENTS
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email e.g. you@gmail.com"
                className="flex-1 px-3.5 py-2.5 bg-white border border-neutral-200 focus:border-neutral-900 focus:outline-none rounded-xl text-xs font-mono"
              />
              <button
                type="submit"
                className="bg-neutral-900 hover:bg-[#C68E65] text-white py-2 px-5 rounded-xl font-mono text-[10.5px] font-bold tracking-wider uppercase transition-colors shrink-0"
              >
                Join Waitlist
              </button>
            </div>
          </form>

          {subscribed && (
            <div className="text-green-700 font-mono text-[10px] mt-2 text-center animate-fade-in flex items-center justify-center gap-1">
              <Bell size={12} className="animate-bounce" /> Waitlist successfully recorded! We will alert you on drop date.
            </div>
          )}
        </div>
      </div>

      {/* Elegant Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {comingSoonItems.map((item, idx) => (
          <div
            key={idx}
            className="group bg-white border border-neutral-100 rounded-3xl p-5 hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-xs"
          >
            <div className="space-y-4">
              {/* Grayscale styled image with Overlay banner */}
              <div className="relative aspect-3/2 w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100">
                <div className="absolute inset-0 bg-neutral-900/40 z-10 group-hover:bg-neutral-900/30 transition-all duration-300" />
                <span className="absolute top-3 left-3 z-20 bg-neutral-900 text-white font-mono text-[9px] py-1 px-2.5 rounded-full uppercase tracking-wider font-bold">
                  {item.badge}
                </span>
                <span className="absolute bottom-3 right-3 z-20 bg-white/95 text-neutral-800 font-mono text-[8px] py-1 px-2.5 rounded-full uppercase tracking-wider font-bold">
                  COMING SOON
                </span>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover select-none filter grayscale saturate-[0.2] transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] font-mono tracking-widest text-[#C68E65] uppercase font-bold block">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-400 font-medium">Coming Soon</span>
              <button
                onClick={() => {
                  setBellNotifiedItem(item.title);
                  setTimeout(() => setBellNotifiedItem(null), 3000);
                }}
                className="text-[#C68E65] font-bold hover:text-neutral-900 transition-colors uppercase flex items-center gap-1.5"
              >
                <Bell size={12} /> Get Alerts
              </button>
            </div>
          </div>
        ))}
      </div>

      {bellNotifiedItem && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1C1C1D] text-white py-3 px-5 rounded-2xl shadow-xl border border-neutral-800 font-mono text-xs flex items-center gap-2.5 animate-fade-in">
          <Sparkles size={14} className="text-yellow-400 animate-spin-slow" />
          <span>Alert list updated for: <strong className="text-[#C68E65]">{bellNotifiedItem}</strong>!</span>
        </div>
      )}

      {/* Return section */}
      <div className="bg-[#FAF9F6] rounded-3xl p-8 sm:p-12 text-center border border-neutral-100 space-y-4 max-w-3xl mx-auto">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
          Shop Handcrafted Slippers Right Now
        </h2>
        <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
          Don’t wait for the new apparel drops to step into premium cozy comfort. Our signature brass monogram stamped slides and platform sandles are prepared on order today.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => setActiveTab('shop')}
            className="bg-neutral-900 hover:bg-[#C68E65] text-white text-xs font-mono py-3.5 px-8 rounded-xl uppercase font-bold tracking-wider transition-colors"
          >
            Explore Slides & Sandal Design
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className="bg-transparent border border-neutral-300 hover:border-neutral-900 text-neutral-800 text-xs font-mono py-3.5 px-8 rounded-xl uppercase font-bold tracking-wider transition-colors"
          >
            Custom Slippers Studio
          </button>
        </div>
      </div>
    </div>
  );
}
