import React, { useState } from 'react';
import { ShoppingBag, Search, Sparkles, MapPin, Menu, X, Landmark, RefreshCw } from 'lucide-react';
import { ProductCategory } from '../types';

interface HeaderProps {
  activeTab: 'home' | 'shop' | 'builder' | 'tracker' | 'about' | 'coming-soon';
  setActiveTab: (tab: 'home' | 'shop' | 'builder' | 'tracker' | 'about' | 'coming-soon') => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' as const },
    { label: 'Shop Catalog', id: 'shop' as const },
    { label: 'Bespoke Custom Builder', id: 'builder' as const, highlight: true },
    { label: 'Track Order', id: 'tracker' as const },
    { label: 'Our Story', id: 'about' as const },
  ];

  return (
    <>
      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <div 
            onClick={() => setActiveTab('home')} 
            className="cursor-pointer flex flex-col items-start select-none"
            id="logo-container"
          >
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-none">
              Just Simple Wears.
            </span>
          </div>

          {/* Large Screen Desktop Nav Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'shop') setSelectedCategory('all');
                }}
                className={`text-sm tracking-wide transition-colors duration-200 py-1.5 relative ${
                  activeTab === item.id 
                    ? 'text-neutral-900 font-semibold' 
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
                id={`nav-${item.id}`}
              >
                {item.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] font-mono bg-[#C68E65] text-white px-1.5 py-0.2 rounded-full flex items-center gap-0.5 animate-pulse uppercase tracking-wider">
                    <Sparkles size={8} /> Custom
                  </span>
                )}
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Header Controls Right */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Quick Access Custom Builder Button */}
            <button
              onClick={() => setActiveTab('builder')}
              className="hidden lg:flex items-center gap-2 bg-[#F9F6F0] hover:bg-[#EFEBE4] border border-[#E6DEC9] text-neutral-800 text-xs font-mono py-2 px-3.5 rounded-full transition-all duration-200"
              id="header-build-btn"
            >
              <Sparkles size={13} className="text-[#C68E65] animate-spin-slow" />
              Build Your Pair
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="group relative flex items-center justify-center p-2 rounded-full text-neutral-800 hover:bg-neutral-50 transition-colors duration-150"
              id="header-cart-btn"
              aria-label="Open your shopping cart"
            >
              <ShoppingBag size={21} strokeWidth={1.8} className="group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neutral-900 text-white font-mono text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full text-neutral-800 hover:bg-neutral-50 transition-colors"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-4 space-y-3 shadow-md animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'shop') setSelectedCategory('all');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm tracking-wide transition-all ${
                  activeTab === item.id
                    ? 'bg-neutral-50 text-neutral-900 font-semibold border-l-4 border-neutral-900'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                } flex items-center justify-between`}
              >
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="text-[9px] bg-[#C68E65] text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-mono flex items-center gap-0.5">
                    <Sparkles size={9} /> Custom
                  </span>
                )}
              </button>
            ))}
            <div className="pt-2 border-t border-neutral-100 flex gap-2">
              <button
                onClick={() => {
                  setActiveTab('builder');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#1C1C1D] text-white py-2.5 rounded-lg text-xs font-mono text-center flex items-center justify-center gap-2"
              >
                <Sparkles size={14} className="text-[#C68E65]" /> DESIGN CUSTOM SLIDES
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
