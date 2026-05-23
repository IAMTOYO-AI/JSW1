import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Award, Hammer, Shield } from 'lucide-react';

interface HeroSectionProps {
  setActiveTab: (tab: 'shop' | 'builder' | 'tracker' | 'about') => void;
}

export default function HeroSection({ setActiveTab }: HeroSectionProps) {
  return (
    <div className="bg-[#FAF9F6] border-b border-neutral-100" id="editorial-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Text Space */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C68E65] uppercase tracking-[0.2em] bg-white border border-neutral-100 py-1.5 px-3.5 rounded-full shadow-xs">
                <Sparkles size={11} className="animate-spin-slow text-[#C68E65]" /> 
                HANDCRAFTED PREMIUM FOOTWEAR
              </span>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight leading-[1.1] sm:leading-none">
                Simple Wears,<br />
                <span className="italic font-light text-[#C68E65]">Timeless Craft.</span>
              </h1>
              
              <p className="text-sm sm:text-base text-neutral-500 max-w-xl leading-relaxed">
                Handcrafted minimal slides, leather sandals, and premium slipper mules designed in Lagos. Built for comfort, curated for elegance, customized uniquely with your initials.
              </p>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setActiveTab('builder')}
                className="bg-[#1C1C1D] hover:bg-[#C68E65] text-white font-mono text-xs tracking-widest font-bold py-4 px-7 rounded-xl uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md"
                id="hero-bespoke-btn"
              >
                <Sparkles size={14} className="text-amber-300 animate-pulse" />
                Slipper Design Studio <ArrowRight size={13} />
              </button>
              
              <button
                onClick={() => {
                  setActiveTab('shop');
                  // scroll to products (which is underneath)
                  const target = document.getElementById('shop-catalog-anchor');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-800 font-mono text-xs tracking-widest font-bold py-4 px-7 rounded-xl uppercase transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs"
                id="hero-shop-btn"
              >
                Explore Catalog
              </button>
            </div>

            {/* Quality assurance pillars */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200/50">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Shield size={14} className="text-[#C68E65]" />
                  <span className="text-xs font-serif font-extrabold text-neutral-900">Genuine Materials</span>
                </div>
                <p className="text-[11px] text-neutral-400">100% thick calf leather upper</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Award size={14} className="text-[#C68E65]" />
                  <span className="text-xs font-serif font-extrabold text-neutral-900">Custom Embossed</span>
                </div>
                <p className="text-[11px] text-neutral-400">Brass hot-foil monogram stamping</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Hammer size={14} className="text-[#C68E65]" />
                  <span className="text-xs font-serif font-extrabold text-neutral-900">Artisan Tailoring</span>
                </div>
                <p className="text-[11px] text-neutral-400">No factory conveyor belts</p>
              </div>
            </div>

          </div>

          {/* Right Product Spotlight Image */}
          <div className="lg:col-span-6 flex justify-center items-center relative">
            <div className="relative aspect-square w-full max-w-[420px] rounded-3xl overflow-hidden border-2 border-white shadow-2xl filter drop-shadow-xl bg-[#FAF9F6] group">
              <img
                src="/src/assets/images/hero_footwear_1779460100429.png"
                alt="Just Simple Wears handmade slides collection"
                className="w-full h-full object-cover select-none group-hover:scale-102 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-5 inset-x-5 bg-white/90 backdrop-blur-sm border border-neutral-100 p-4 rounded-2xl flex justify-between items-center text-xs">
                <div>
                  <span className="font-serif font-bold text-neutral-900 block">Classic Double-Strap Slide</span>
                  <span className="text-[10px] text-neutral-500 font-mono">Espresso Croc-Leather Finish</span>
                </div>
                <button 
                  onClick={() => setActiveTab('builder')}
                  className="bg-neutral-900 hover:bg-[#C68E65] text-white py-1.5 px-3 rounded-lg text-[10px] uppercase font-mono tracking-wider transition-colors inline-flex items-center gap-1 font-bold"
                >
                  Configure
                </button>
              </div>
            </div>

            {/* Small offset floating sticker badge */}
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-amber-500 text-white font-mono text-[9px] w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-xl rotate-[12deg] select-none text-center p-1 uppercase leading-tight font-extrabold">
              <span>★ Bespoke</span>
              <span>Engravings</span>
              <span>In Lagos ★</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
