import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, Info, Award, HelpCircle, FileText, Check } from 'lucide-react';
import { CustomSlipperDesign, CartItem } from '../types';

interface CustomSlipperBuilderProps {
  onAddToCart: (item: CartItem) => void;
  setActiveTab: (tab: 'shop' | 'builder' | 'tracker' | 'about') => void;
}

export default function CustomSlipperBuilder({ onAddToCart, setActiveTab }: CustomSlipperBuilderProps) {
  // Slipper configuration state
  const [style, setStyle] = useState<CustomSlipperDesign['style']>('single-strap');
  const [material, setMaterial] = useState<CustomSlipperDesign['material']>('leather');
  const [strapColorIdx, setStrapColorIdx] = useState(0);
  const [insoleColorIdx, setInsoleColorIdx] = useState(0);
  const [soleColorIdx, setSoleColorIdx] = useState(0);
  const [monogramText, setMonogramText] = useState('');
  const [monogramStyle, setMonogramStyle] = useState<CustomSlipperDesign['monogramStyle']>('gold');
  const [size, setSize] = useState<number>(42);
  const [addedMessage, setAddedMessage] = useState(false);

  // New features based on 3D Customizer guide
  const [charm, setCharm] = useState<CustomSlipperDesign['charm']>('none');
  const [viewAngle, setViewAngle] = useState<'perspective' | 'top' | 'lateral'>('perspective');
  const [zoomScale, setZoomScale] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Available options lists
  const styles = [
    { id: 'single-strap' as const, name: 'Chunky Platform Thong', basePrice: 32500, desc: 'A premium wide-cut puffy thong strap, providing extreme comfort and absolute elegance.' },
    { id: 'double-strap' as const, name: 'Dual-Strap Puffy Thong', basePrice: 34500, desc: 'Two parallel slim padded straps fitted with polished gold buckles.' },
    { id: 'criss-cross' as const, name: 'Criss-Cross Split Thong', basePrice: 35000, desc: 'Overlapping diagonal bands with subtle textured lines meeting the central toe post.' },
    { id: 'buckle' as const, name: 'Statement Ring Thong', basePrice: 36000, desc: 'Puffy side bands connected to the toe post by an ornamental metallic ring.' },
  ];

  const materials = [
    { id: 'leather' as const, name: 'Calf Leather', priceMod: 0, desc: 'Full-grain top leather with a polished satin gloss finishes.' },
    { id: 'suede' as const, name: 'Italian Suede', priceMod: 2500, desc: 'Premium velvet texture, extremely breathable and luxurious.' },
    { id: 'croc' as const, name: 'Croc Embossed', priceMod: 4000, desc: 'High-end exotic croco texture pressed on genuine leather.' },
    { id: 'denim' as const, name: 'Cotton Raw Denim', priceMod: 1500, desc: 'Robust indigo-dyed cotton face with feathered classic details.' },
  ];

  const strapColors = [
    { name: 'Tan Gold', hex: '#C68E65' },
    { name: 'Espresso Charcoal', hex: '#3E2723' },
    { name: 'Onyx Midnight', hex: '#1C1C1D' },
    { name: 'Emerald Velvet', hex: '#1B4D3E' },
    { name: 'Ivory Linen', hex: '#F2EDE4' },
    { name: 'Denim Indigo', hex: '#3B4F5C' },
  ];

  const insoleColors = [
    { name: 'Desert Tan Suede', hex: '#C19A6B' },
    { name: 'Carbon Black Felt', hex: '#222222' },
    { name: 'Warm Cream Silk', hex: '#FDFBF7' },
    { name: 'Corkwood Classic', hex: '#DFBA6B' },
  ];

  const soleColors = [
    { name: 'Shadow Charcoal', hex: '#1A1A1A' },
    { name: 'Ecru Sandstone', hex: '#EBE4D5' },
  ];

  const charms = [
    { id: 'none' as const, name: 'Absolute Minimalist', price: 0, icon: '∅', desc: 'Sleek, pristine design with zero attachment pins.' },
    { id: 'star' as const, name: 'Sovereign Brass Star', price: 2000, icon: '★', desc: 'A premium hand-carved miniature golden star motif.' },
    { id: 'heart' as const, name: 'Love Signet Token', price: 2500, icon: '♥', desc: 'A rich, detailed golden brass heart crest.' },
    { id: 'crown' as const, name: 'Monarch sovereign Crown', price: 3000, icon: '👑', desc: 'An imperial, high-contrast micro majestic crown crest.' },
    { id: 'lion' as const, name: 'Lagos Lion Crest', price: 3500, icon: '🦁', desc: 'Embossed Nigerian lion head medallion representing noble craft.' }
  ];

  const sizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

  // Dynamic pricing calculations
  const [price, setPrice] = useState(32500);

  useEffect(() => {
    const selectedStyleObj = styles.find((s) => s.id === style);
    const selectedMatObj = materials.find((m) => m.id === material);
    const base = selectedStyleObj ? selectedStyleObj.basePrice : 32500;
    const modifier = selectedMatObj ? selectedMatObj.priceMod : 0;
    
    // Add minor charge for initials
    const initialsCharge = monogramText.trim() ? 2000 : 0;

    // Add charm pricing
    const selectedCharmObj = charms.find((c) => c.id === charm);
    const charmCharge = selectedCharmObj ? selectedCharmObj.price : 0;
    
    setPrice(base + modifier + initialsCharge + charmCharge);
  }, [style, material, monogramText, charm]);

  // Handle building and adding to cart
  const handleAddToCart = () => {
    const customSlipper: CustomSlipperDesign = {
      id: `custom-${Date.now()}`,
      style,
      material,
      strapColor: strapColors[strapColorIdx].name,
      strapColorHex: strapColors[strapColorIdx].hex,
      insoleColor: insoleColors[insoleColorIdx].name,
      insoleColorHex: insoleColors[insoleColorIdx].hex,
      soleColor: soleColors[soleColorIdx].name,
      soleColorHex: soleColors[soleColorIdx].hex,
      monogramText: monogramText.toUpperCase().slice(0, 3),
      monogramStyle,
      size,
      price,
      charm,
    };

    const cartItem: CartItem = {
      id: customSlipper.id,
      customDesign: customSlipper,
      quantity: 1,
      selectedSize: size,
    };

    onAddToCart(cartItem);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 4000);
  };

  // Track cursor coordinates across the frame boundaries to drive real-time tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) - 0.5; // range [-0.5, 0.5]
    const y = ((e.clientY - rect.top) / rect.height) - 0.5; // range [-0.5, 0.5]
    setMousePos({ x, y });
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="bespoke-builder">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-xs font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block flex items-center justify-center gap-1.5">
          <Sparkles size={12} className="animate-pulse" /> Custom Handmade Footwear
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
          Bespoke Slipper Design Studio
        </h1>
        <p className="text-sm text-neutral-500 leading-relaxed">
          Design your bespoke chunky platform thong slippers from selected premium materials, robust denim, velvety suede, or exotic leathers on anatomical soft cushion beds, and personalize them with custom hot-stamped monograms.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Visual Slipper Interactive Preview Simulator */}
        <div className="lg:col-span-12 xl:col-span-7 bg-[#FBFBFA] border border-neutral-100/90 rounded-3xl p-4 sm:p-8 flex flex-col items-center justify-between min-h-[500px] lg:sticky lg:top-28">
          
          {/* Header Controls: Live Visual, Custom Angle Selector and Zoom slider */}
          <div className="w-full flex flex-col sm:flex-row gap-3 items-center justify-between border-b border-neutral-100 pb-4 mb-4">
            <span className="text-[10px] font-mono text-neutral-400 bg-white shadow-xs border border-neutral-150/40 py-1.5 px-3 rounded-full uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
              🎨 interactive 3D studio draft
            </span>

            {/* Camera views */}
            <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl text-xs font-mono">
              <button 
                onClick={() => setViewAngle('perspective')} 
                className={`px-3 py-1.5 rounded-lg transition-all ${viewAngle === 'perspective' ? 'bg-white shadow text-neutral-900 font-bold' : 'text-neutral-500 hover:text-neutral-800'}`}
                title="Slipper 3/4 perspective angle view"
              >
                Perspective
              </button>
              <button 
                onClick={() => setViewAngle('top')} 
                className={`px-3 py-1.5 rounded-lg transition-all ${viewAngle === 'top' ? 'bg-white shadow text-neutral-900 font-bold' : 'text-neutral-500 hover:text-neutral-800'}`}
                title="Overhead orthogonal view"
              >
                Heel to Toe
              </button>
              <button 
                onClick={() => setViewAngle('lateral')} 
                className={`px-3 py-1.5 rounded-lg transition-all ${viewAngle === 'lateral' ? 'bg-white shadow text-neutral-900 font-bold' : 'text-neutral-500 hover:text-neutral-800'}`}
                title="Profile side wall structure view"
              >
                Side Wall
              </button>
            </div>
          </div>

          {/* Interactive Zoom and Hover wrapper */}
          <div 
            className="w-full max-w-[340px] h-[330px] relative flex justify-center items-center cursor-grab active:cursor-grabbing select-none"
            id="customizer-svg-frame"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              setMousePos({ x: 0, y: 0 });
            }}
            style={{
              perspective: '1000px',
            }}
          >
            {/* Realtime responsive scale matrix */}
            <div 
              className="w-full h-full"
              style={{
                transform: isHovered 
                  ? `perspective(1000px) rotateY(${mousePos.x * 20}deg) rotateX(${-mousePos.y * 20}deg) scale(${zoomScale})` 
                  : `perspective(1000px) rotateY(0deg) rotateX(0deg) scale(${zoomScale})`,
                transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                transformStyle: 'preserve-3d'
              }}
            >
              <svg 
                viewBox="0 0 320 300" 
                className="w-full h-full filter drop-shadow-[0_16px_36px_rgba(40,40,40,0.14)]"
              >
                <defs>
                  {/* Leather/Suede subtle grains or patterns */}
                  <pattern id="croc-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 0 0 L 20 0 L 20 20 L 0 20 Z" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />
                    <ellipse cx="10" cy="10" rx="8" ry="6" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" />
                  </pattern>
                  
                  <pattern id="denim-pattern" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" />
                    <line x1="0" y1="0" x2="8" y2="0" stroke="rgba(0,0,0,0.08)" strokeWidth="0.5" />
                  </pattern>

                  {/* 3D shading gradients */}
                  <linearGradient id="sole-3d-shading" x1="0%" y1="70%" x2="100%" y2="30%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                    <stop offset="35%" stopColor="#000000" stopOpacity="0.12" />
                    <stop offset="70%" stopColor="#000000" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.75" />
                  </linearGradient>

                  <linearGradient id="strap-3d-shading" x1="0%" y1="100%" x2="65%" y2="0%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0.25" />
                    <stop offset="75%" stopColor="#ffffff" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
                  </linearGradient>

                  {/* Drop shadow filter for base and shadow */}
                  <filter id="shadow-blur" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>
                </defs>

                {/* -------------------- VIEW 1: PERSPECTIVE 3D 3/4 VIEW -------------------- */}
                {viewAngle === 'perspective' && (
                  <g>
                    {/* 1. Ultra Soft Floor Ambient Shadow */}
                    <ellipse cx="152" cy="245" rx="112" ry="30" fill="black" opacity="0.16" filter="url(#shadow-blur)" />

                    {/* 2. Platform Sole Side Wall (Creates the thick chunky height on outer side) */}
                    <path
                      d="M 215 112 C 235 110, 255 125, 245 145 C 235 165, 175 200, 105 220 C 85 225, 62 215, 60 195 L 60 235 C 62 255, 85 265, 105 260 C 175 240, 235 205, 245 185 C 255 165, 235 150, 215 152 Z"
                      fill={soleColors[soleColorIdx].hex}
                      stroke="rgba(0,0,0,0.12)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 215 112 C 235 110, 255 125, 245 145 C 235 165, 175 200, 105 220 C 85 225, 62 215, 60 195 L 60 235 C 62 255, 85 265, 105 260 C 175 240, 235 205, 245 185 C 255 165, 235 150, 215 152 Z"
                      fill="url(#sole-3d-shading)"
                      opacity="0.45"
                      style={{ mixBlendMode: 'multiply' }}
                    />

                    {/* 3. Insole Cushioned Top Bed Layer */}
                    <path
                      d="M 215 112 C 235 110, 255 125, 245 145 C 235 165, 175 200, 105 220 C 85 225, 62 215, 60 195 C 55 175, 75 160, 120 140 C 160 120, 200 114, 215 112 Z"
                      fill={insoleColors[insoleColorIdx].hex}
                      stroke="rgba(0,0,0,0.06)"
                      strokeWidth="1"
                    />

                    {/* Insole Recessed Molded Comfort Cushion Bed */}
                    <path
                      d="M 210 118 C 228 116, 243 128, 235 144 C 226 161, 170 193, 107 211 C 90 215, 71 207, 68 191 C 65 174, 80 162, 120 144 C 158 126, 195 120, 210 118 Z"
                      fill="#000000"
                      opacity="0.08"
                      style={{ mixBlendMode: 'multiply' }}
                    />

                    {/* Ergonomic Cushion Stitching lines */}
                    <path
                      d="M 212 115 C 231 113, 247 126, 239 144 C 230 162, 172 196, 106 215 C 87 220, 68 211, 65 193 C 61 175, 77 161, 120 142 C 159 123, 197 117, 212 115 Z"
                      fill="none"
                      stroke="rgba(0,0,0,0.12)"
                      strokeWidth="0.8"
                      strokeDasharray="2,3"
                    />

                    {/* 4. Overlay Gold/Silver Hot-Stamped Initials Monogram inside the heel frame */}
                    {monogramText.trim() ? (
                      <g transform="translate(210, 134) rotate(-18)">
                        <ellipse cx="0" cy="0" rx="18" ry="10" fill="none" stroke={
                          monogramStyle === 'gold' 
                            ? '#D4AF37' 
                            : monogramStyle === 'silver' 
                              ? '#CCCCCC' 
                              : 'rgba(0,0,0,0.15)'
                        } strokeWidth="0.8" />
                        
                        <text 
                          x="0" 
                          y="1.5" 
                          textAnchor="middle" 
                          fontSize="7" 
                          fontWeight="bold" 
                          fontFamily="serif" 
                          letterSpacing="1.2"
                          fill={
                            monogramStyle === 'gold' 
                              ? '#E6BF3F' 
                              : monogramStyle === 'silver' 
                                ? '#F0F0F0' 
                                : 'rgba(0,0,0,0.45)'
                          }
                          style={{
                            textShadow: monogramStyle !== 'blind' 
                              ? '0px 0.5px 1.5px rgba(0,0,0,0.3)' 
                              : 'none'
                          }}
                        >
                          {monogramText.trim().toUpperCase()}
                        </text>
                        <text x="0" y="6.5" textAnchor="middle" fontSize="2.8" fill="rgba(0,0,0,0.35)" fontFamily="serif">
                          BESPOKE EU {size}
                        </text>
                      </g>
                    ) : (
                      <g transform="translate(210, 134) rotate(-18)">
                        <ellipse cx="0" cy="0" rx="16" ry="9" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.6" />
                        <text x="0" y="1" textAnchor="middle" fontSize="3.5" fill="rgba(0,0,0,0.35)" fontFamily="serif" letterSpacing="0.1">
                          JUST SIMPLE WEARS
                        </text>
                        <text x="0" y="5" textAnchor="middle" fontSize="2.8" fill="rgba(0,0,0,0.25)" fontFamily="mono">
                          EU {size}
                        </text>
                      </g>
                    )}

                    {/* STYLE A: SINGLE STRAP (Chunky Platform Thong) */}
                    {style === 'single-strap' && (
                      <g>
                        {/* Outer/Lower Strap */}
                        <g>
                          <path d="M 83 186 C 96 205, 108 214, 122 211" fill="none" stroke="#000000" strokeWidth="10" strokeLinecap="round" opacity="0.22" />
                          <path d="M 84 186 C 97 205, 107 213, 122 211" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="11" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 84 186 C 97 205, 107 213, 122 211" fill="none" stroke="url(#croc-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.45" />}
                          {material === 'denim' && <path d="M 84 186 C 97 205, 107 213, 122 211" fill="none" stroke="url(#denim-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.7" />}
                          <path d="M 84 186 C 97 205, 107 213, 122 211" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="11.2" strokeLinecap="round" opacity="0.32" />
                          <path d="M 85 187 C 98 204, 106 211, 120 209" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
                          <path d="M 84 186 C 97 205, 107 213, 122 211" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" strokeDasharray="2,2" strokeLinecap="round" />
                        </g>

                        {/* Inner/Upper Strap */}
                        <g>
                          <path d="M 84 187 C 105 168, 126 150, 145 133" fill="none" stroke="#000000" strokeWidth="11.5" strokeLinecap="round" opacity="0.22" />
                          <path d="M 85 187 C 106 168, 127 150, 144 132" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="12" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 85 187 C 106 168, 127 150, 144 132" fill="none" stroke="url(#croc-pattern)" strokeWidth="12.2" strokeLinecap="round" opacity="0.45" />}
                          {material === 'denim' && <path d="M 85 187 C 106 168, 127 150, 144 132" fill="none" stroke="url(#denim-pattern)" strokeWidth="12.2" strokeLinecap="round" opacity="0.75" />}
                          <path d="M 85 187 C 106 168, 127 150, 144 132" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="12.2" strokeLinecap="round" opacity="0.32" />
                          <path d="M 86 188 C 107 167, 128 148, 143 131" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.22" />
                          <path d="M 85 187 C 106 168, 127 150, 144 132" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" strokeDasharray="2,2" strokeLinecap="round" />
                        </g>

                        {/* Central post */}
                        <path d="M 85 188 L 85 196" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
                        <ellipse cx="85" cy="188" rx="6.5" ry="4.5" fill={strapColors[strapColorIdx].hex} stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
                        <ellipse cx="85" cy="188" rx="4" ry="2" fill="#ffffff" opacity="0.18" />
                      </g>
                    )}

                    {/* STYLE B: DOUBLE STRAP (Dual-Strap Puffy Thong with buckles) */}
                    {style === 'double-strap' && (
                      <g>
                        {/* Outer Branch - Split dual-bands */}
                        <g>
                          <path d="M 83 186 C 94 200, 102 208, 116 206" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 83 186 C 94 200, 102 208, 116 206" fill="none" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" opacity="0.4" />}
                          {material === 'denim' && <path d="M 83 186 C 94 200, 102 208, 116 206" fill="none" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" opacity="0.6" />}
                          <path d="M 83 186 C 94 200, 102 208, 116 206" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="5.7" strokeLinecap="round" opacity="0.25" />

                          <path d="M 85 189 C 97 207, 108 215, 122 211" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 85 189 C 97 207, 108 215, 122 211" fill="none" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" opacity="0.4" />}
                          {material === 'denim' && <path d="M 85 189 C 97 207, 108 215, 122 211" fill="none" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" opacity="0.6" />}
                          <path d="M 85 189 C 97 207, 108 215, 122 211" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="5.7" strokeLinecap="round" opacity="0.25" />

                          {/* Micro Golden Buckles */}
                          <g transform="translate(104, 203) rotate(35)">
                            <rect x="-2" y="-3.5" width="5" height="7" rx="1" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                            <rect x="-0.8" y="-1.8" width="2.2" height="4" fill="#1C1C1D" />
                          </g>
                          <g transform="translate(112, 210) rotate(35)">
                            <rect x="-2" y="-3.5" width="5" height="7" rx="1" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                            <rect x="-0.8" y="-1.8" width="2.2" height="4" fill="#1C1C1D" />
                          </g>
                        </g>

                        {/* Inner Branch */}
                        <g>
                          <path d="M 84 187 C 102 166, 120 148, 137 131" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="6" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 84 187 C 102 166, 120 148, 137 131" fill="none" stroke="url(#croc-pattern)" strokeWidth="6.2" strokeLinecap="round" opacity="0.4" />}
                          {material === 'denim' && <path d="M 84 187 C 102 166, 120 148, 137 131" fill="none" stroke="url(#denim-pattern)" strokeWidth="6.2" strokeLinecap="round" opacity="0.6" />}
                          <path d="M 84 187 C 102 166, 120 148, 137 131" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="6.2" strokeLinecap="round" opacity="0.25" />

                          <path d="M 86 190 C 107 172, 126 153, 143 135" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="6" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 86 190 C 107 172, 126 153, 143 135" fill="none" stroke="url(#croc-pattern)" strokeWidth="6.2" strokeLinecap="round" opacity="0.4" />}
                          {material === 'denim' && <path d="M 86 190 C 107 172, 126 153, 143 135" fill="none" stroke="url(#denim-pattern)" strokeWidth="6.2" strokeLinecap="round" opacity="0.6" />}
                          <path d="M 86 190 C 107 172, 126 153, 143 135" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="6.2" strokeLinecap="round" opacity="0.25" />
                        </g>

                        <path d="M 85 188 L 85 196" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="85" cy="188" r="5.5" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                        <ellipse cx="85" cy="188" rx="3.5" ry="2" fill={strapColors[strapColorIdx].hex} />
                      </g>
                    )}

                    {/* STYLE C: CRISS-CROSS STRAPS */}
                    {style === 'criss-cross' && (
                      <g>
                        <g>
                          <path d="M 85 188 C 101 176, 118 160, 137 131" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="9" strokeLinecap="round" opacity="0.85" />
                          <path d="M 85 188 C 101 176, 118 160, 137 131" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="9.2" strokeLinecap="round" opacity="0.22" />
                        </g>
                        <g>
                          <path d="M 84 186 C 98 206, 107 213, 122 211" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 84 186 C 98 206, 107 213, 122 211" fill="none" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.4" />}
                          {material === 'denim' && <path d="M 84 186 C 98 206, 107 213, 122 211" fill="none" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.6" />}
                          <path d="M 84 186 C 98 206, 107 213, 122 211" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="10.7" strokeLinecap="round" opacity="0.32" />
                        </g>
                        <g>
                          <path d="M 88 188 C 106 168, 127 150, 144 132" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 88 188 C 106 168, 127 150, 144 132" fill="none" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.45" />}
                          {material === 'denim' && <path d="M 88 188 C 106 168, 127 150, 144 132" fill="none" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.75" />}
                          <path d="M 88 188 C 106 168, 127 150, 144 132" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="10.7" strokeLinecap="round" opacity="0.32" />
                        </g>
                        <path d="M 85 188 L 85 196" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
                        <ellipse cx="85" cy="188" rx="5.5" ry="4" fill={strapColors[strapColorIdx].hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.5" />
                      </g>
                    )}

                    {/* STYLE D: MONOBUCKLE BAND */}
                    {style === 'buckle' && (
                      <g>
                        <g>
                          <path d="M 92 192 C 101 206, 110 213, 122 211" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="9.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 92 192 C 101 206, 110 213, 122 211" fill="none" stroke="url(#croc-pattern)" strokeWidth="9.7" strokeLinecap="round" opacity="0.45" />}
                          {material === 'denim' && <path d="M 92 192 C 101 206, 110 213, 122 211" fill="none" stroke="url(#denim-pattern)" strokeWidth="9.7" strokeLinecap="round" opacity="0.75" />}
                          <path d="M 92 192 C 101 206, 110 213, 122 211" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="9.7" strokeLinecap="round" opacity="0.35" />
                        </g>
                        <g>
                          <path d="M 92 184 C 110 167, 128 149, 144 132" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                          {material === 'croc' && <path d="M 92 184 C 110 167, 128 149, 144 132" fill="none" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.45" />}
                          {material === 'denim' && <path d="M 92 184 C 110 167, 128 149, 144 132" fill="none" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.75" />}
                          <path d="M 92 184 C 110 167, 128 149, 144 132" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="10.7" strokeLinecap="round" opacity="0.32" />
                        </g>
                        <g>
                          <circle cx="85" cy="188" r="7.5" fill="none" stroke="#D4AF37" strokeWidth="2.8" />
                          <circle cx="85" cy="188" r="7.5" fill="none" stroke="#9A7B1C" strokeWidth="0.8" />
                          <rect x="84" y="178" width="2" height="20" fill="#D4AF37" rx="0.5" />
                        </g>
                        <path d="M 85 188 L 85 196" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" />
                      </g>
                    )}

                    {/* Charm Rendering inside Perspective View */}
                    {charm !== 'none' && (
                      <g transform="translate(85, 188) scale(1)">
                        {charm === 'star' && (
                          <polygon points="0,-6 1.8,-1.8 6.3,-1.8 2.7,1 4.1,5.2 0,2.6 -4.1,5.2 -2.7,1 -6.3,-1.8 -1.8,-1.8" fill="#F4C430" stroke="#B8860B" strokeWidth="0.8" />
                        )}
                        {charm === 'heart' && (
                          <path d="M 0 -3 C -1.5 -5, -4 -5, -5 -3 C -6 -1, -4 2, 0 5 C 4 2, 6 -1, 5 -3 C 4 -5, 1.5 -5, 0 -3 Z" fill="#E0115F" stroke="#8B0000" strokeWidth="0.8" />
                        )}
                        {charm === 'crown' && (
                          <g transform="scale(0.85) translate(0, -2)">
                            <path d="M -6 4 L 6 4 L 5 -2 L 2 1 L 0 -4 L -2 1 L -5 -2 Z" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.8" />
                          </g>
                        )}
                        {charm === 'lion' && (
                          <g transform="scale(0.85)">
                            <circle cx="0" cy="0" r="5.5" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.8" />
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                )}

                {/* -------------------- VIEW 2: TOP-DOWN OVERHEAD VIEW -------------------- */}
                {viewAngle === 'top' && (
                  <g>
                    {/* Shadow */}
                    <ellipse cx="160" cy="265" rx="72" ry="14" fill="black" opacity="0.12" filter="url(#shadow-blur)" />
                    
                    {/* Outsole Base Profile */}
                    <path 
                      d="M 160 30 C 120 30, 98 70, 98 130 C 98 165, 108 185, 108 215 C 108 245, 118 273, 160 273 C 202 273, 212 245, 212 215 C 212 185, 222 165, 222 130 C 222 70, 200 30, 160 30 Z" 
                      fill={soleColors[soleColorIdx].hex} 
                      stroke="rgba(0,0,0,0.18)" 
                      strokeWidth="1.5" 
                    />
                    
                    {/* Insole comfort bed */}
                    <path 
                      d="M 160 35 C 124 35, 104 74, 104 130 C 104 163, 114 183, 114 212 C 114 240, 124 268, 160 268 C 196 268, 206 240, 206 212 C 206 183, 216 163, 216 130 C 216 74, 196 35, 160 35 Z" 
                      fill={insoleColors[insoleColorIdx].hex} 
                    />

                    {/* Footprint recess cushion */}
                    <path 
                      d="M 160 42 C 128 42, 110 78, 110 130 C 110 161, 118 181, 118 209 C 118 235, 126 260, 160 260 C 194 260, 202 235, 202 209 C 202 181, 210 161, 210 130 C 210 78, 192 42, 160 42 Z" 
                      fill="#000000" 
                      opacity="0.08" 
                      style={{ mixBlendMode: 'multiply' }} 
                    />

                    {/* Stitching lines */}
                    <path 
                      d="M 160 45 C 130 45, 112 80, 112 130 C 112 161, 120 181, 120 209 C 120 236, 128 262, 160 262 C 192 262, 200 236, 200 209 C 200 181, 208 161, 208 130 C 208 80, 190 45, 160 45 Z" 
                      fill="none" 
                      stroke="rgba(0,0,0,0.14)" 
                      strokeWidth="0.8" 
                      strokeDasharray="2.5,3.5" 
                    />

                    {/* Monogram/Logo in Heel Bed closer to base */}
                    {monogramText.trim() ? (
                      <g transform="translate(160, 215)">
                        <ellipse cx="0" cy="0" rx="19" ry="10" fill="none" stroke={monogramStyle === 'gold' ? '#D4AF37' : monogramStyle === 'silver' ? '#CCCCCC' : 'rgba(0,0,0,0.15)'} strokeWidth="0.8" />
                        <text x="0" y="2.5" textAnchor="middle" fontSize="8" fontWeight="bold" fontFamily="serif" letterSpacing="1.2" fill={monogramStyle === 'gold' ? '#E6BF3F' : monogramStyle === 'silver' ? '#F0F0F0' : 'rgba(0,0,0,0.45)'}>
                          {monogramText.trim().toUpperCase()}
                        </text>
                        <text x="0" y="8" textAnchor="middle" fontSize="3" fill="rgba(0,0,0,0.35)" fontFamily="serif">
                          BESPOKE EU {size}
                        </text>
                      </g>
                    ) : (
                      <g transform="translate(160, 215)">
                        <ellipse cx="0" cy="0" rx="17" ry="9" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.6" />
                        <text x="0" y="1" textAnchor="middle" fontSize="3.6" fill="rgba(0,0,0,0.35)" fontFamily="serif">
                          JUST SIMPLE WEARS
                        </text>
                        <text x="0" y="5.5" textAnchor="middle" fontSize="2.8" fill="rgba(0,0,0,0.25)" fontFamily="mono">
                          EU {size}
                        </text>
                      </g>
                    )}

                    {/* STRAP OVERLAY LAYERS */}
                    {style === 'single-strap' && (
                      <g>
                        <path d="M 160 90 C 144 95, 118 120, 114 155 M 160 102 C 148 105, 126 128, 122 157" stroke={strapColors[strapColorIdx].hex} strokeWidth="11" strokeLinecap="round" />
                        {material === 'croc' && <path d="M 160 90 C 144 95, 118 120, 114 155" stroke="url(#croc-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.45" />}
                        {material === 'denim' && <path d="M 160 90 C 144 95, 118 120, 114 155" stroke="url(#denim-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.75" />}
                        
                        <path d="M 160 90 C 176 95, 202 120, 206 155 M 160 102 C 172 105, 194 128, 198 157" stroke={strapColors[strapColorIdx].hex} strokeWidth="11" strokeLinecap="round" />
                        {material === 'croc' && <path d="M 160 90 C 176 95, 202 120, 206 155" stroke="url(#croc-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.45" />}
                        {material === 'denim' && <path d="M 160 90 C 176 95, 202 120, 206 155" stroke="url(#denim-pattern)" strokeWidth="11.2" strokeLinecap="round" opacity="0.75" />}
                        
                        <circle cx="160" cy="90" r="5.5" fill="#111111" />
                      </g>
                    )}

                    {style === 'double-strap' && (
                      <g>
                        <path d="M 160 90 C 146 95, 122 118, 116 142" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                        <path d="M 160 90 C 174 95, 198 118, 204 142" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                        
                        <path d="M 160 95 C 146 102, 120 128, 114 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                        <path d="M 160 95 C 174 102, 200 128, 206 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="5.5" strokeLinecap="round" />
                        
                        {material === 'croc' && (
                          <g opacity="0.4">
                            <path d="M 160 90 C 146 95, 122 118, 116 142" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 90 C 174 95, 198 118, 204 142" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 95 C 146 102, 120 128, 114 158" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 95 C 174 102, 200 128, 206 158" stroke="url(#croc-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                          </g>
                        )}
                        {material === 'denim' && (
                          <g opacity="0.7">
                            <path d="M 160 90 C 146 95, 122 118, 116 142" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 90 C 174 95, 198 118, 204 142" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 95 C 146 102, 120 128, 114 158" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                            <path d="M 160 95 C 174 102, 200 128, 206 158" stroke="url(#denim-pattern)" strokeWidth="5.7" strokeLinecap="round" />
                          </g>
                        )}
                        
                        <g transform="translate(136, 110) rotate(-15)">
                          <rect x="-2.5" y="-3.5" width="5" height="7" rx="1" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                        </g>
                        <g transform="translate(184, 110) rotate(15)">
                          <rect x="-2.5" y="-3.5" width="5" height="7" rx="1" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                        </g>
                        <circle cx="160" cy="90" r="5" fill="#111111" />
                      </g>
                    )}

                    {style === 'criss-cross' && (
                      <g>
                        <path d="M 160 90 C 140 102, 116 128, 112 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="10" strokeLinecap="round" />
                        <path d="M 160 90 C 180 102, 204 128, 208 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="10" strokeLinecap="round" />
                        
                        <path d="M 154 94 C 142 108, 126 130, 122 156" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" />
                        <path d="M 166 94 C 178 108, 194 130, 198 156" stroke="rgba(0,0,0,0.18)" strokeWidth="1.2" strokeLinecap="round" />
                        
                        {material === 'croc' && (
                          <g opacity="0.45">
                            <path d="M 160 90 C 140 102, 116 128, 112 158" stroke="url(#croc-pattern)" strokeWidth="10.2" strokeLinecap="round" />
                            <path d="M 160 90 C 180 102, 204 128, 208 158" stroke="url(#croc-pattern)" strokeWidth="10.2" strokeLinecap="round" />
                          </g>
                        )}
                        {material === 'denim' && (
                          <g opacity="0.75">
                            <path d="M 160 90 C 140 102, 116 128, 112 158" stroke="url(#denim-pattern)" strokeWidth="10.2" strokeLinecap="round" />
                            <path d="M 160 90 C 180 102, 204 128, 208 158" stroke="url(#denim-pattern)" strokeWidth="10.2" strokeLinecap="round" />
                          </g>
                        )}
                        <circle cx="160" cy="90" r="5" fill="#111111" />
                      </g>
                    )}

                    {style === 'buckle' && (
                      <g>
                        <path d="M 160 104 C 143 112, 118 132, 114 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                        <path d="M 160 104 C 177 112, 202 132, 206 158" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                        
                        {material === 'croc' && (
                          <g opacity="0.45">
                            <path d="M 160 104 C 143 112, 118 132, 114 158" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" />
                            <path d="M 160 104 C 177 112, 202 132, 206 158" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" />
                          </g>
                        )}
                        {material === 'denim' && (
                          <g opacity="0.75">
                            <path d="M 160 104 C 143 112, 118 132, 114 158" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" />
                            <path d="M 160 104 C 177 112, 202 132, 206 158" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" />
                          </g>
                        )}
                        
                        <circle cx="160" cy="96" r="9.5" fill="none" stroke="#D4AF37" strokeWidth="2.8" />
                        <circle cx="160" cy="96" r="9.5" fill="none" stroke="#9A7B1C" strokeWidth="0.8" />
                        <line x1="160" y1="87" x2="160" y2="105" stroke="#D4AF37" strokeWidth="2" />
                        <line x1="160" y1="90" x2="160" y2="95" stroke="#111111" strokeWidth="4" />
                      </g>
                    )}

                    {/* Charm overlay */}
                    {charm !== 'none' && (
                      <g transform={`translate(160, ${style === 'buckle' ? 96 : 90})`}>
                        {charm === 'star' && (
                          <polygon points="0,-7 2.1,-2.1 7.2,-2.1 3.1,1.1 4.7,6 0,3 -4.7,6 -3.1,1.1 -7.2,-2.1 -2.1,-2.1" fill="#F4C430" stroke="#B8860B" strokeWidth="1" />
                        )}
                        {charm === 'heart' && (
                          <path d="M 0 -3 C -2 -6, -5 -6, -6 -3 C -7 0, -5 3, 0 7 C 5 3, 7 0, 6 -3 C 5 -6, 2 -6, 0 -3 Z" fill="#E0115F" stroke="#8B0000" strokeWidth="1" />
                        )}
                        {charm === 'crown' && (
                          <g transform="translate(0, -1)">
                            <path d="M -7 4 L 7 4 L 5 -3 L 2 1 L 0 -5 L -2 1 L -5 -3 Z" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.8" />
                            <circle cx="0" cy="-5.5" r="1" fill="#ffffff" />
                          </g>
                        )}
                        {charm === 'lion' && (
                          <g>
                            <circle cx="0" cy="0" r="7" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="1" />
                            <circle cx="0" cy="-0.6" r="2.5" fill="#9A7B1C" />
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                )}

                {/* -------------------- VIEW 3: LATERAL SIDE WALL-PROFILE VIEW -------------------- */}
                {viewAngle === 'lateral' && (
                  <g>
                    {/* Shadow */}
                    <ellipse cx="160" cy="225" rx="122" ry="11" fill="black" opacity="0.14" filter="url(#shadow-blur)" />
                    
                    {/* Outsole Side thickness Profile base */}
                    <path 
                      d="M 33 165 C 45 152, 100 150, 140 160 C 180 170, 230 158, 275 158 C 285 158, 292 166, 287 196 C 283 216, 270 216, 240 216 C 180 216, 100 216, 50 211 C 33 208, 28 185, 33 165 Z" 
                      fill={soleColors[soleColorIdx].hex} 
                      stroke="rgba(0,0,0,0.18)" 
                      strokeWidth="1" 
                    />
                    
                    {/* Footbeds tread horizontal grooves */}
                    <path d="M 52 210 L 64 213 M 82 212 L 94 214 M 112 213 L 124 215 M 142 214 L 154 216 M 172 214 L 184 215" stroke="rgba(0,0,0,0.22)" strokeWidth="2.5" />
                    
                    {/* Cushioned footbed top trim detail */}
                    <path 
                      d="M 33 165 C 45 152, 100 150, 140 160 C 180 170, 230 158, 275 158 C 285 158, 281 151, 275 151 C 230 151, 180 163, 140 153 C 100 143, 45 146, 33 161 Z" 
                      fill={insoleColors[insoleColorIdx].hex} 
                    />

                    <path 
                      d="M 35 163 C 45 154, 100 152, 140 162 C 180 172, 230 160, 273 160" 
                      fill="none" 
                      stroke="rgba(0,0,0,0.15)" 
                      strokeWidth="0.8" 
                      strokeDasharray="2,2" 
                    />

                    {/* Strap profile representation */}
                    {style === 'single-strap' && (
                      <g>
                        <path d="M 68 135 C 80 135, 130 148, 192 161" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="12" strokeLinecap="round" />
                        {material === 'croc' && <path d="M 68 135 C 80 135, 130 148, 192 161" fill="none" stroke="url(#croc-pattern)" strokeWidth="12.2" strokeLinecap="round" opacity="0.45" />}
                        {material === 'denim' && <path d="M 68 135 C 80 135, 130 148, 192 161" fill="none" stroke="url(#denim-pattern)" strokeWidth="12.2" strokeLinecap="round" opacity="0.75" />}
                        <path d="M 68 135 C 80 135, 130 148, 192 161" fill="none" stroke="url(#strap-3d-shading)" strokeWidth="12.2" strokeLinecap="round" opacity="0.25" />
                        
                        <path d="M 70 135 C 82 135, 130 148, 190 160" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" strokeDasharray="1.5,1.5" />
                        <line x1="68" y1="135" x2="68" y2="157" stroke="#111111" strokeWidth="4.5" />
                      </g>
                    )}

                    {style === 'double-strap' && (
                      <g>
                        <path d="M 68 135 C 78 135, 110 145, 155 155" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="6" strokeLinecap="round" />
                        <path d="M 71 138 C 82 138, 125 150, 190 160" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="6" strokeLinecap="round" />
                        
                        {material === 'croc' && (
                          <g opacity="0.4">
                            <path d="M 68 135 C 78 135, 110 145, 155 155" fill="none" stroke="url(#croc-pattern)" strokeWidth="6.2" strokeLinecap="round" />
                            <path d="M 71 138 C 82 138, 125 150, 190 160" fill="none" stroke="url(#croc-pattern)" strokeWidth="6.2" strokeLinecap="round" />
                          </g>
                        )}
                        {material === 'denim' && (
                          <g opacity="0.7">
                            <path d="M 68 135 C 78 135, 110 145, 155 155" fill="none" stroke="url(#denim-pattern)" strokeWidth="6.2" strokeLinecap="round" />
                            <path d="M 71 138 C 82 138, 125 150, 190 160" fill="none" stroke="url(#denim-pattern)" strokeWidth="6.2" strokeLinecap="round" />
                          </g>
                        )}
                        
                        <g transform="translate(110, 142) rotate(10)">
                          <rect x="-2" y="-3.5" width="4" height="7" rx="1.2" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                        </g>
                        <g transform="translate(138, 149) rotate(10)">
                          <rect x="-2" y="-3.5" width="4" height="7" rx="1.2" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.4" />
                        </g>
                        <line x1="68" y1="135" x2="68" y2="157" stroke="#111111" strokeWidth="4.5" />
                      </g>
                    )}

                    {style === 'criss-cross' && (
                      <g>
                        <path d="M 68 135 C 80 135, 120 145, 190 160" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                        <path d="M 72 138 C 85 138, 115 142, 155 153" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="8.5" strokeLinecap="round" opacity="0.85" />
                        
                        {material === 'croc' && <path d="M 68 135 C 80 135, 120 145, 190 160" fill="none" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.45" />}
                        {material === 'denim' && <path d="M 68 135 C 80 135, 120 145, 190 160" fill="none" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.75" />}
                        <line x1="68" y1="135" x2="68" y2="157" stroke="#111111" strokeWidth="4.5" />
                      </g>
                    )}

                    {style === 'buckle' && (
                      <g>
                        <path d="M 78 138 C 90 138, 130 148, 192 161" fill="none" stroke={strapColors[strapColorIdx].hex} strokeWidth="10.5" strokeLinecap="round" />
                        {material === 'croc' && <path d="M 78 138 C 90 138, 130 148, 192 161" fill="none" stroke="url(#croc-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.45" />}
                        {material === 'denim' && <path d="M 78 138 C 90 138, 130 148, 192 161" fill="none" stroke="url(#denim-pattern)" strokeWidth="10.7" strokeLinecap="round" opacity="0.75" />}
                        
                        <circle cx="68" cy="135" r="7.5" fill="none" stroke="#D4AF37" strokeWidth="2.5" />
                        <circle cx="68" cy="135" r="7.5" fill="none" stroke="#9A7B1C" strokeWidth="0.8" />
                        <rect x="67" y="127" width="2" height="16" fill="#D4AF37" rx="0.5" />
                        <line x1="68" y1="135" x2="68" y2="157" stroke="#111111" strokeWidth="4.5" />
                      </g>
                    )}

                    {/* Charms element */}
                    {charm !== 'none' && (
                      <g transform="translate(68, 135)">
                        {charm === 'star' && (
                          <polygon points="0,-6 1.8,-1.8 6.3,-1.8 2.7,1 4.1,5.2 0,2.6 -4.1,5.2 -2.7,1 -6.3,-1.8 -1.8,-1.8" fill="#F4C430" stroke="#B8860B" strokeWidth="0.8" />
                        )}
                        {charm === 'heart' && (
                          <path d="M 0 -3 C -1.5 -5, -4 -5, -5 -3 C -6 -1, -4 2, 0 5 C 4 2, 6 -1, 5 -3 C 4 -5, 1.5 -5, 0 -3 Z" fill="#E0115F" stroke="#8B0000" strokeWidth="0.8" />
                        )}
                        {charm === 'crown' && (
                          <path d="M -5 3 L 5 3 L 4 -2 L 1.5 1 L 0 -3.5 L -1.5 1 L -4 -2 Z" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.8" />
                        )}
                        {charm === 'lion' && (
                          <circle cx="0" cy="0" r="4.5" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.8" />
                        )}
                      </g>
                    )}
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Interactive Zoom Adjustment slider */}
          <div className="w-full max-w-xs mt-2 flex items-center gap-3">
            <span className="text-[10px] font-mono text-neutral-400">Zoom Specs:</span>
            <input 
              type="range" 
              min="0.8" 
              max="1.7" 
              step="0.05" 
              value={zoomScale} 
              onChange={(e) => setZoomScale(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#C68E65]"
            />
            <span className="text-[10px] font-mono text-neutral-600 font-semibold">{Math.round(zoomScale * 100)}%</span>
          </div>

          {/* Slipper Current Summary Information Board */}
          <div className="w-full mt-6 bg-white border border-neutral-100/60 p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between shadow-xs">
            <div className="space-y-0.5 text-center sm:text-left">
              <span className="text-[10px] font-mono text-neutral-400 block uppercase">Bespoke Recipe</span>
              <span className="text-xs font-semibold text-neutral-800">
                {styles.find(s => s.id === style)?.name} in {materials.find(m => m.id === material)?.name}
              </span>
              <span className="text-[10px] text-neutral-500 block">
                Strap: <span className="font-mono text-[9px] font-bold" style={{ color: strapColors[strapColorIdx].hex }}>●</span> {strapColors[strapColorIdx].name} | Charm: <span className="text-[#C68E65] font-bold">{charms.find(c => c.id === charm)?.name}</span> | Monogram: {monogramText.trim() ? `${monogramText.toUpperCase()} (${monogramStyle})` : 'None'}
              </span>
            </div>
            <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-neutral-100 pt-3 sm:pt-0 sm:pl-4 w-full sm:w-auto">
              <span className="text-[10px] font-mono text-neutral-400 block">Total Est. Price</span>
              <span className="text-base font-mono font-extrabold text-[#C68E65]">{formatNaira(price)}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Custom Configuration Controls Workspace */}
        <div className="lg:col-span-5 space-y-7">
          
          {/* Section 1: Strap Design Styles */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block">
              Step 1: Outsole Silhouette
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {styles.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setStyle(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-center justify-between ${
                    style === item.id
                      ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                      : 'border-neutral-200/60 bg-white text-neutral-800 hover:border-neutral-400'
                  }`}
                  id={`config-style-${item.id}`}
                >
                  <div className="space-y-0.5">
                    <span className="font-semibold block">{item.name}</span>
                    <span className={`text-[11px] block transition-colors ${style === item.id ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {item.desc}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold pl-3">
                    {formatNaira(item.basePrice)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Materials Choice */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block flex items-center justify-between">
              <span>Step 2: Premium Upper Material</span>
              {material !== 'leather' && (
                <span className="text-[10px] text-[#C68E65] font-mono lowercase">+ {formatNaira(materials.find(m => m.id === material)?.priceMod || 0)}</span>
              )}
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {materials.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMaterial(m.id)}
                  className={`text-left p-3 rounded-xl border transition-all flex flex-col justify-between h-20 ${
                    material === m.id
                      ? 'border-neutral-800 bg-neutral-50 font-semibold ring-1 ring-neutral-800'
                      : 'border-neutral-200/60 bg-white text-neutral-700 hover:border-neutral-300'
                  }`}
                  id={`config-material-${m.id}`}
                >
                  <span className="text-xs font-bold block">{m.name}</span>
                  <div className="w-full flex justify-between items-end">
                    <span className="text-[9px] text-neutral-400 leading-tight block line-clamp-1">{m.desc}</span>
                    <span className="text-[10px] font-mono font-extrabold text-neutral-700 whitespace-nowrap pl-1">
                      {m.priceMod === 0 ? 'Free' : `+${m.priceMod / 1000}k`}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Strap Colors Swatch */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block">
              Step 3: Strap Finish: <span className="text-neutral-800 font-semibold">{strapColors[strapColorIdx].name}</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {strapColors.map((color, idx) => (
                <button
                  key={color.name}
                  onClick={() => setStrapColorIdx(idx)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center relative transition-shadow ${
                    strapColorIdx === idx 
                      ? 'border-neutral-950 scale-105 shadow-md' 
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  id={`config-color-${color.name.toLowerCase().replace(' ', '-')}`}
                >
                  <span className="sr-only">{color.name}</span>
                  {strapColorIdx === idx && (
                    <span className={`w-2 h-2 rounded-full ${idx === 4 ? 'bg-black' : 'bg-white'}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Insole Finish */}
          <div className="space-y-3">
            <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block">
              Step 4: Micro-Cushion Insole Bed: <span className="text-neutral-800 font-semibold">{insoleColors[insoleColorIdx].name}</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {insoleColors.map((color, idx) => (
                <button
                  key={color.name}
                  onClick={() => setInsoleColorIdx(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border flex items-center gap-2 transition-all ${
                    insoleColorIdx === idx 
                      ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900' 
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                  }`}
                  id={`config-insole-${idx}`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-neutral-200 block" style={{ backgroundColor: color.hex }} />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          {/* Section 5: Sole selection */}
          <div className="mb-4">
            <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-2">
              Step 5: Support Outsole Base: <span className="text-neutral-800 font-semibold">{soleColors[soleColorIdx].name}</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {soleColors.map((sc, idx) => (
                <button
                  key={sc.name}
                  onClick={() => setSoleColorIdx(idx)}
                  className={`p-3 rounded-xl border text-xs font-medium text-left flex items-center gap-2.5 transition-all ${
                    soleColorIdx === idx
                      ? 'border-[#C68E65] bg-[#FAF8F5] font-semibold'
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                  }`}
                  id={`config-sole-${idx}`}
                >
                  <span className="w-4 h-4 rounded-xs border border-neutral-300 block" style={{ backgroundColor: sc.hex }} />
                  {sc.name.split(' ')[0]} Base
                </button>
              ))}
            </div>
          </div>

          {/* Section 6: Monogram Engraving Details */}
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-150/40 space-y-3.5">
            <div className="flex items-start justify-between">
              <label className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest block flex items-center gap-1">
                Step 6: Gold / Silver Monogram Engraving (+₦2,000)
              </label>
              <span className="bg-[#EFEBE4] text-[#C68E65] text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-sm uppercase">Bespoke Detail</span>
            </div>
            
            <p className="text-[11px] text-neutral-500 leading-relaxed">
              We stamp up to 3 initials by hand onto the heel lining of your sandals using custom, solid-brass heated lettering presses for a signature touch.
            </p>

            <div className="flex gap-2.5">
              {/* Initials Text Box */}
              <input
                type="text"
                placeholder="E.g. JSW"
                maxLength={3}
                value={monogramText}
                onChange={(e) => setMonogramText(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())}
                className="w-24 px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg text-neutral-800 placeholder-neutral-300 tracking-widest uppercase text-center font-mono font-bold focus:outline-none focus:border-neutral-900"
                id="monogram-input"
              />

              {/* Monogram stamp style selection */}
              <div className="flex-1 grid grid-cols-3 gap-1.5">
                {[
                  { id: 'gold' as const, name: 'Gold Foil' },
                  { id: 'silver' as const, name: 'Silver Foil' },
                  { id: 'blind' as const, name: 'Blind Stamp' },
                ].map((st) => (
                  <button
                    key={st.id}
                    disabled={!monogramText.trim()}
                    onClick={() => setMonogramStyle(st.id)}
                    className={`py-2 px-1.5 rounded-lg text-[10px] font-mono uppercase text-center border font-semibold transition-all ${
                      !monogramText.trim()
                        ? 'opacity-40 cursor-not-allowed bg-neutral-100 border-neutral-200 text-neutral-400'
                        : monogramStyle === st.id
                          ? 'border-neutral-900 bg-neutral-900 text-white shadow-xs'
                          : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                    }`}
                    id={`config-monogram-${st.id}`}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 6b: Attachment Charm Medallion Accessories */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                Step 6b: Attachment Ornaments & Charms
              </label>
              <span className="text-[10px] text-[#C68E65] font-mono font-bold bg-[#FAF8F5] px-2 py-0.5 rounded-sm">Premium Accents</span>
            </div>
            <p className="text-[11px] text-neutral-500 leading-relaxed">
              Elevate your bespoke thong with a hand-affixed premium golden-brass emblem positioned on the toe-post anchorage.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {charms.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCharm(c.id)}
                  className={`p-3 text-left rounded-xl border text-xs transition-all flex items-center gap-3 ${
                    charm === c.id
                      ? 'border-neutral-900 bg-neutral-900 text-white shadow-md'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
                  }`}
                  id={`config-charm-${c.id}`}
                >
                  <span className={`text-lg w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 font-bold select-none transition-colors ${charm === c.id ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-200'}`}>
                    {c.icon}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <span className={`font-bold block truncate ${charm === c.id ? 'text-white' : 'text-neutral-900'}`}>{c.name}</span>
                    <span className={`text-[10px] block truncate ${charm === c.id ? 'text-neutral-300' : 'text-neutral-400'}`}>{c.desc}</span>
                    <span className={`font-mono font-bold text-[10px] block ${charm === c.id ? 'text-yellow-400' : 'text-[#C68E65]'}`}>
                      {c.price === 0 ? 'Complementary' : `+ ${formatNaira(c.price)}`}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 7: Size Sizing Chart */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest">
              <span>Step 7: Universal Sizing Selection</span>
              <span className="text-neutral-500 lowercase">Standard EU Sizes</span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`py-2 rounded-lg text-xs font-mono font-semibold text-center border transition-all ${
                    size === s
                      ? 'border-neutral-950 bg-neutral-950 text-white font-bold ring-1 ring-neutral-900'
                      : 'border-neutral-150/70 bg-white text-neutral-700 hover:border-neutral-300'
                  }`}
                  id={`config-size-${s}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Section 8: Call to Actions */}
          <div className="pt-3 space-y-3.5">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white py-3.5 px-6 rounded-xl font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 flex items-center justify-center gap-3 shadow-md"
              id="builder-add-to-cart-btn"
            >
              <ShoppingBag size={15} />
              Add Bespoke Pair to Bag • {formatNaira(price)}
            </button>
            
            {addedMessage && (
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs py-3 px-4 rounded-xl flex items-center gap-2 animate-bounce font-mono">
                <Check size={14} /> Your custom slides have been successfully added to your shopping bag. Proceed to checkout to finalize your commission.
              </div>
            )}

            {/* Quality assurance panel */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="text-center p-2.5 bg-[#FAF9F6] border border-neutral-100/50 rounded-xl space-y-1">
                <Award size={15} className="mx-auto text-[#C68E65]" />
                <span className="text-[9px] font-mono text-neutral-700 font-bold block">100% Handcrafted</span>
                <span className="text-[8px] text-neutral-400 block line-clamp-1">Lagos Artisan Finished</span>
              </div>
              <div className="text-center p-2.5 bg-[#FAF9F6] border border-neutral-100/50 rounded-xl space-y-1">
                <Award size={15} className="mx-auto text-[#C68E65]" />
                <span className="text-[9px] font-mono text-neutral-700 font-bold block">Size Guarantee</span>
                <span className="text-[8px] text-neutral-400 block line-clamp-1">Complimentary exchanges</span>
              </div>
              <div className="text-center p-2.5 bg-[#FAF9F6] border border-neutral-100/50 rounded-xl space-y-1">
                <Award size={15} className="mx-auto text-[#C68E65]" />
                <span className="text-[9px] font-mono text-neutral-700 font-bold block">10 Working Days</span>
                <span className="text-[8px] text-neutral-400 block line-clamp-1">Production cycle time</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
