import React, { useState } from 'react';
import { X, ShoppingBag, Heart, Shield, Landmark, Truck } from 'lucide-react';
import { Product, CartItem } from '../types';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function ProductDetailsModal({ product, onClose, onAddToCart }: ProductDetailsModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(() => product ? (product.sizes[2] || product.sizes[0]) : 0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [addedSuccessfully, setAddedSuccessfully] = useState(false);
  const [notes, setNotes] = useState('');

  if (!product) return null;

  // Currency helper in Naira
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  const handleAddToCart = () => {
    const notesKey = notes.trim() ? `-${notes.trim().substring(0, 16)}` : '';
    const cartItem: CartItem = {
      id: `${product.id}-${product.colors[selectedColorIdx].name}-${selectedSize}${notesKey}`,
      product: product,
      quantity: 1,
      selectedColor: product.colors[selectedColorIdx].name,
      selectedSize: selectedSize,
      notes: notes.trim() || undefined,
    };

    onAddToCart(cartItem);
    setAddedSuccessfully(true);
    setTimeout(() => {
      setAddedSuccessfully(false);
      onClose(); // Optional: close details
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" id="product-details-modal">
      
      {/* Background Overlay */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-neutral-900/65 backdrop-blur-sm transition-opacity duration-300" 
        aria-hidden="true" 
      />

      {/* Modal Window */}
      <div className="relative bg-white rounded-3xl text-left shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-neutral-100 z-10 transition-all duration-350 ease-out animate-fade-in">
        
        {/* Close Hook Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 bg-white/95 p-2.5 rounded-full border border-neutral-150 text-neutral-800 hover:bg-neutral-950 hover:text-white transition-colors cursor-pointer"
          id="close-modal-btn"
          aria-label="Close product specs modal"
        >
          <X size={18} />
        </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-4">
            
            {/* Left Side: Images Workspace */}
            <div className="p-6 md:p-8 space-y-4">
              <div className="aspect-square bg-[#FAF9F6] rounded-2xl overflow-hidden border border-neutral-100">
                <img
                  src={product.images[selectedImageIdx] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnail list */}
              <div className="flex gap-2.5 overflow-x-auto py-1">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-16 h-16 rounded-lg border-2 overflow-hidden flex-shrink-0 relative ${
                      selectedImageIdx === idx 
                        ? 'border-neutral-950 scale-102 ring-1 ring-neutral-900' 
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    id={`thumb-image-${idx}`}
                  >
                    <img src={imgUrl} alt="Footwear facet focus" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Product Settings and Specs */}
            <div className="p-6 md:p-8 md:pl-2 flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                {/* Header indicators */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-widest bg-[#FAF6F0] border border-[#E6DEC9] px-2 py-0.5 rounded-sm font-bold">
                    {product.materials[0]}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">
                    Category: {product.category.toUpperCase()}
                  </span>
                </div>

                {/* Name & Pricing */}
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
                    {product.name}
                  </h2>
                  <div className="flex items-baseline space-x-3 mt-1.5">
                    <span className="text-xl font-mono font-bold text-neutral-900">
                      {formatNaira(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm font-mono text-neutral-400 line-through">
                        {formatNaira(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-neutral-600 leading-relaxed font-sans">
                  {product.description}
                </p>

                {/* Sizing choosing grid */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest">
                    <span>Select Size</span>
                    <span className="text-[10px] lowercase text-neutral-400 font-medium h-4">EU Sizing Standards</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-10 h-10 rounded-lg text-xs font-mono font-bold text-center border transition-all ${
                          selectedSize === s
                            ? 'border-neutral-950 bg-neutral-950 text-white font-bold'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                        }`}
                        id={`modal-size-${s}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color choosing circles */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest block">
                    Choose Leather Tone: <span className="text-neutral-800 font-semibold">{product.colors[selectedColorIdx].name}</span>
                  </span>
                  <div className="flex gap-3">
                    {product.colors.map((color, idx) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center relative ${
                          selectedColorIdx === idx 
                            ? 'border-neutral-950 scale-102 shadow-xs' 
                            : 'border-transparent hover:scale-102'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        id={`modal-color-${color.name.toLowerCase().replace(' ', '-')}`}
                      >
                        {selectedColorIdx === idx && (
                          <span className={`w-1.5 h-1.5 rounded-full ${idx === 4 || color.hex === '#FAF9F6' ? 'bg-black' : 'bg-white'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Premium Specs list */}
                <div className="pt-2">
                  <span className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest block mb-1.5">
                    Specifications & Details
                  </span>
                  <ul className="text-xs text-neutral-500 space-y-1.5 list-disc pl-4 leading-relaxed font-sans">
                    {product.features.map((feat, index) => (
                      <li key={index}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {/* General/Special Notes Input */}
                <div className="pt-2 space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest">
                    <span>General Order Notes</span>
                    <span className="text-[10px] text-amber-600 font-serif lowercase font-semibold italic">Optional</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 font-sans leading-relaxed">
                    Need extra cushion, special fit corrections, gift-wrapping, or customized details? Let our leather crafters know.
                  </p>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g. Wrap as a luxury gift, or request half-size spacing adjustments..."
                    className="w-full px-3 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 text-neutral-800 placeholder-neutral-400 resize-none h-16 shadow-inner"
                    maxLength={280}
                    id="product-special-notes-textarea"
                  />
                </div>

              </div>

              {/* Order buttons and quality stamps */}
              <div className="pt-5 border-t border-neutral-100/70 space-y-4">
                <button
                  onClick={handleAddToCart}
                  disabled={addedSuccessfully}
                  className={`w-full py-3.5 px-6 rounded-xl font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 flex items-center justify-center gap-3 shadow-md border ${
                    addedSuccessfully 
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-emerald-100' 
                      : 'bg-[#1C1C1D] border-[#1C1C1D] hover:bg-[#C68E65] text-white hover:border-[#C68E65]'
                  }`}
                  id="modal-add-to-cart-btn"
                >
                  <ShoppingBag size={14} />
                  {addedSuccessfully ? 'Added Successfully!' : `Add to Shopping Bag • ${formatNaira(product.price)}`}
                </button>

                {/* Safeguards footer tags */}
                <div className="grid grid-cols-3 gap-1.5 border-t border-neutral-50 pt-2 text-center text-neutral-400 font-mono text-[9px]">
                  <span className="flex items-center justify-center gap-1 py-1">
                    <Truck size={10} className="text-[#C68E65]" /> Fast Delivery
                  </span>
                  <span className="flex items-center justify-center gap-1 py-1 border-x border-neutral-100">
                    <Shield size={10} className="text-[#C68E65]" /> Genuine Leather
                  </span>
                  <span className="flex items-center justify-center gap-1 py-1">
                    <Landmark size={10} className="text-[#C68E65]" /> Free Returns
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
    </div>
  );
}
