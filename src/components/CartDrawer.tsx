import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Currency utility in Naira
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.product ? item.product.price : (item.customDesign ? item.customDesign.price : 0);
      return acc + price * item.quantity;
    }, 0);
  };

  const totalAmount = calculateSubtotal();

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
      <div className="absolute inset-0 overflow-hidden">
        
        {/* Backdrop overlay panel */}
        <div 
          onClick={onClose} 
          className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity" 
          aria-hidden="true" 
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10" id="cart-drawer-body">
          <div className="w-screen max-w-md bg-white flex flex-col justify-between shadow-2xl ring-1 ring-black/5 animate-slide-in">
            
            {/* Header segment */}
            <div className="p-6 border-b border-neutral-100/80 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag size={21} className="text-[#C68E65]" />
                <h2 className="text-base font-bold text-neutral-905 tracking-tight font-serif">
                  Your Shopping Bag
                </h2>
                <span className="font-mono text-xs bg-neutral-100 text-neutral-600 py-0.5 px-2 rounded-full font-bold">
                  {cartItems.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50"
                id="cart-close-btn"
                aria-label="Close cart drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content List Block */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-[#FAF9F6] p-5 rounded-full text-neutral-400">
                    <ShoppingBag size={38} strokeWidth={1.2} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-neutral-800 font-serif">Your bag is empty</p>
                    <p className="text-xs text-neutral-400 max-w-[210px] mx-auto leading-relaxed">
                      Handcrafted footwear is waiting! Explore the catalog or craft some custom slides.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="mt-2 text-xs font-mono font-bold uppercase tracking-wider bg-neutral-900 text-white py-2.5 px-6 rounded-lg hover:bg-[#C68E65] transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => {
                  const isCustom = !!item.customDesign;
                  const itemTitle = isCustom ? 'Custom Handmade Slipper' : item.product?.name;
                  const itemPrice = isCustom ? item.customDesign!.price : item.product!.price;
                  const itemImgUrl = isCustom 
                    ? '/src/assets/images/custom_monogram_1779460118014.png' 
                    : item.product!.images[0];
                  
                  return (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 p-4 rounded-2xl border border-neutral-100 bg-white shadow-xs hover:border-neutral-200 transition-colors"
                      id={`cart-item-${item.id}`}
                    >
                      {/* Left Thumbnail Image */}
                      <div className="w-16 h-16 bg-[#FAF9F6] border border-neutral-100 rounded-xl overflow-hidden flex-shrink-0 relative">
                        <img
                          src={itemImgUrl}
                          alt={itemTitle}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {isCustom && (
                          <span className="absolute bottom-0 inset-x-0 text-[7px] text-center font-mono py-0.5 bg-[#C68E65]/90 text-white font-extrabold uppercase tracking-wide">
                            Bespoke
                          </span>
                        )}
                      </div>

                      {/* Info & Config Details */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="text-xs font-bold text-neutral-900 truncate leading-snug">
                            {itemTitle}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-neutral-300 hover:text-rose-500 p-1 rounded-sm cursor-pointer"
                            id={`delete-cart-item-${item.id}`}
                            aria-label="Remove item from bag"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        {/* Custom attributes */}
                        {isCustom ? (
                          <div className="text-[10px] text-neutral-500 font-mono space-y-0.5 bg-neutral-50 p-1.5 rounded-md border border-neutral-200/50 mt-1 lines-clamp-3">
                            <span className="block font-bold text-neutral-600">Style: {item.customDesign?.style.toUpperCase()}</span>
                            <span className="block">Mat: {item.customDesign?.material.toUpperCase()} | Upper: {item.customDesign?.strapColor}</span>
                            <span className="block">Sole: {item.customDesign?.soleColor.split(' ')[0]}</span>
                            {item.customDesign?.monogramText && (
                              <span className="block text-[#C68E65] font-extrabold">Engraved Initials: "{item.customDesign.monogramText}" ({item.customDesign.monogramStyle})</span>
                            )}
                            {item.customDesign?.charm && item.customDesign.charm !== 'none' && (
                              <span className="block text-amber-600 font-extrabold">Attached Charm: {item.customDesign.charm.toUpperCase()}</span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[10px] text-neutral-500 font-mono space-y-0.5">
                            <span>Color/Finish: {item.selectedColor}</span>
                          </div>
                        )}

                        <div className="text-[10px] text-neutral-505 font-mono">
                          Size Segment: EU <span className="font-bold text-neutral-800">{item.selectedSize}</span>
                        </div>

                        {item.notes && (
                          <div className="text-[10px] bg-[#FAF8F5] text-amber-800 font-mono p-1.5 rounded border border-[#E6DEC9] mt-1">
                            <span className="font-bold text-[9px] block text-amber-900 uppercase">Order Note:</span>
                            <span className="italic block leading-normal font-sans">"{item.notes}"</span>
                          </div>
                        )}

                        {/* Adjust qty panel */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center border border-neutral-200 rounded-md">
                            <button
                              disabled={item.quantity <= 1}
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-xs text-neutral-500 hover:bg-neutral-50"
                              aria-label="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="px-2 py-0.5 text-xs font-mono font-medium text-neutral-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-neutral-500 hover:bg-neutral-50"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          
                          <span className="text-xs font-mono font-bold text-neutral-800">
                            {formatNaira(itemPrice * item.quantity)}
                          </span>
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Summary & Checkout Button */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-neutral-100 bg-neutral-50 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono text-neutral-505 font-medium">
                    <span>Itemized Subtotal</span>
                    <span className="text-neutral-800 font-semibold">{formatNaira(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-neutral-505 font-medium border-t border-neutral-200/50 pt-2 text-neutral-800 font-extrabold">
                    <span className="font-serif text-sm">Bag Total Price</span>
                    <span className="text-base text-[#C68E65]">{formatNaira(totalAmount)}</span>
                  </div>
                </div>

                <p className="text-[10px] text-neutral-400 font-mono leading-relaxed flex items-start gap-1">
                  <AlertCircle size={11} className="text-neutral-400 mt-0.5 shrink-0" />
                  Nigerian regional logistics delivery fees are aggregated dynamically during checkout selection.
                </p>

                <button
                  onClick={onCheckout}
                  className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white font-mono text-xs tracking-widest font-bold py-3.5 px-6 rounded-xl uppercase transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                  id="cart-checkout-btn"
                >
                  Proceed to Checkout <ArrowRight size={13} />
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
