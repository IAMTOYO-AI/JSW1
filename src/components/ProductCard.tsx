import React, { useState } from 'react';
import { Sparkles, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onOpenDetails: (product: Product) => void;
  onOpenCustomizer: () => void;
}

export default function ProductCard({ product, onOpenDetails, onOpenCustomizer }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Helper to format currency in Naira
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  const mainImageUrl = product.images[0];
  const secondaryImageUrl = product.images[1] || product.images[0];

  return (
    <div
      onClick={() => onOpenDetails(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer flex flex-col h-full bg-white border border-neutral-100/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative"
      id={`product-card-${product.id}`}
    >
      {/* Dynamic Badge */}
      {product.badge && (
        <span className="absolute top-3.5 left-3.5 z-10 text-[10px] font-mono tracking-wider bg-neutral-900/90 text-neutral-100 px-2.5 py-1 rounded-full uppercase">
          {product.badge}
        </span>
      )}

      {/* Gender Identifier Tag */}
      <span className="absolute top-3.5 right-3.5 z-10 text-[9px] font-mono tracking-wider bg-white/90 text-neutral-800 px-2.5 py-1 rounded-full border border-neutral-100 font-medium">
        {product.gender}
      </span>

      {/* Image Container */}
      <div className="relative aspect-square w-full bg-[#FAF9F6] overflow-hidden">
        <img
          src={isHovered ? secondaryImageUrl : mainImageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Subtle Overlay Action indicator */}
        <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button className="bg-white text-neutral-900 text-xs font-mono font-medium py-2.5 px-4.5 rounded-full flex items-center gap-2 shadow-lg scale-95 group-hover:scale-100 transition-all duration-300" aria-label="Quick view product specs">
            <Eye size={14} className="text-[#C68E65]" /> Quick Details
          </button>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Material highlight */}
          <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-widest block font-medium">
            {product.materials[0]}
          </span>
          
          <h3 className="font-serif text-base text-neutral-900 font-semibold group-hover:text-[#C68E65] transition-colors line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing & Size Summary */}
        <div className="mt-4 pt-3 border-t border-neutral-100/50 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-mono text-neutral-800 font-bold">
              {formatNaira(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] font-mono text-neutral-400 line-through">
                {formatNaira(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">
            Sizes: {product.sizes[0]}-{product.sizes[product.sizes.length - 1]}
          </span>
        </div>
      </div>
    </div>
  );
}
