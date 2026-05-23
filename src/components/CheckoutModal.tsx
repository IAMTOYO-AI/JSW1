import React, { useState } from 'react';
import { X, Check, Landmark, CreditCard, Sparkles, RefreshCw, AlertCircle, ShoppingBag, Clock, Calendar } from 'lucide-react';
import { CartItem, Order, OrderStatus } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: (order: Order) => void;
  onClearCart: () => void;
  setActiveTab: (tab: 'home' | 'shop' | 'builder' | 'tracker' | 'about' | 'coming-soon') => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
  onClearCart,
  setActiveTab,
}: CheckoutModalProps) {
  // Billing address state
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Payment simulated state
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'card'>('transfer');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Processing loader
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCreated, setOrderCreated] = useState<Order | null>(null);
  const [formError, setFormError] = useState('');

  // Custom Order Dynamic States
  const isCustomOrder = cartItems.some((item) => !!item.customDesign);
  const [customStatus, setCustomStatus] = useState<OrderStatus>('processing');
  const [customPaymentMethod, setCustomPaymentMethod] = useState<'transfer' | 'card'>('transfer');
  const [customIsPaying, setCustomIsPaying] = useState(false);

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

  const sSubtotal = calculateSubtotal();
  const sDeliveryFee = 0;
  const sTotal = sSubtotal;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone || !address) {
      setFormError('Please fill in all standard contact and address inputs.');
      return;
    }
    setFormError('');

    setIsProcessing(true);

    const trackingCode = `JSW-${Math.floor(1050 + Math.random() * 8900)}`;
    const newOrder: Order = {
      id: trackingCode,
      createdAt: new Date().toISOString(),
      customerName,
      email,
      phone,
      address,
      state: deliveryMethod === 'delivery' ? 'Bolt Delivery' : 'Workshop Pickup',
      items: [...cartItems],
      total: sTotal,
      status: isCustomOrder ? 'processing' : 'received',
      notes: additionalNotes || undefined
    };

    if (isCustomOrder) {
      // Custom manufacturing flow
      setTimeout(() => {
        setIsProcessing(false);
        setOrderCreated(newOrder);
        setCustomStatus('processing');
        onOrderSuccess(newOrder); // Adds processing order to database

        // A order is being processed, and then when confirmed from backend, moves to accepted
        setTimeout(() => {
          setCustomStatus('accepted');
          const acceptedOrder: Order = { ...newOrder, status: 'accepted' };
          setOrderCreated(acceptedOrder);
          onOrderSuccess(acceptedOrder); // Update order status to accepted
        }, 4000);

      }, 1500);
    } else {
      // Standard shop catalog order flow -> instant payment
      setTimeout(() => {
        setIsProcessing(false);
        setOrderCreated(newOrder);
        onOrderSuccess(newOrder);
      }, 2500);
    }
  };

  const handleFinishAndTrack = () => {
    onClearCart();
    onClose();
    setActiveTab('tracker');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" id="checkout-modal">
      
      {/* Background Overlay */}
      <div 
        onClick={orderCreated ? undefined : onClose} 
        className="fixed inset-0 bg-neutral-900/65 backdrop-blur-sm transition-opacity duration-300" 
        aria-hidden="true" 
      />

      {/* Modal Box */}
      <div className="relative bg-white rounded-3xl text-left shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-neutral-150 z-10 transition-all duration-350 ease-out animate-fade-in">
        
        {/* Close Hook */}
        {!orderCreated && (
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="absolute top-5 right-5 z-20 bg-white/95 p-2.5 rounded-full border border-neutral-150 text-neutral-800 hover:bg-neutral-950 hover:text-white transition-colors cursor-pointer"
            id="checkout-close-btn"
            aria-label="Close checkout portal"
          >
            <X size={18} />
          </button>
        )}

          {orderCreated ? (
            isCustomOrder ? (
              /* PROGRESSIVE REALTIME STEP TRACKER FOR CUSTOM MAKING ORDERS */
              <div className="p-6 sm:p-10 text-left space-y-6" id="checkout-custom-progress-pane">
                
                {/* Header detail */}
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-amber-50/60 text-[#C68E65] border border-amber-100 rounded-full flex items-center justify-center mx-auto shadow-sm animate-pulse">
                    <Sparkles className="text-[#C68E65]" size={20} />
                  </div>
                  <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
                    Bespoke Handcraft Syncing Gateway
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight text-center">
                    Custom Order Processing
                  </h2>
                  <p className="text-xs text-neutral-500 max-w-md mx-auto text-center">
                    Bespoke slipper layouts trigger physical material audits. Trace the live backend verification cycle below:
                  </p>
                </div>

                {/* Tracking ID Badge Bar */}
                <div className="bg-[#FAF9F6] border border-neutral-150 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                  <div>
                    <span className="text-neutral-400 block text-[9px] uppercase tracking-wider">COZY TRACKING SLIP ID</span>
                    <span className="font-bold text-neutral-900 text-sm">{orderCreated.id}</span>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-neutral-400 block text-[9px] uppercase tracking-wider">ESTIMATED LAUNCH</span>
                    <span className="font-bold text-[#C68E65]">7-9 Days (Handcrafted)</span>
                  </div>
                </div>

                {/* THE PROGRESS STEPS */}
                <div className="space-y-5 pt-2">
                  
                  {/* Step 1: Order is Being Processed */}
                  <div className="flex gap-4 items-start relative pb-4 border-l-2 border-neutral-150 pl-6 ml-3">
                    <span className={`absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      customStatus === 'processing'
                        ? 'bg-neutral-950 text-white border-neutral-950 animate-pulse'
                        : 'bg-emerald-600 text-white border-emerald-600'
                    }`}>
                      {customStatus === 'processing' ? '1' : '✓'}
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">1. Order is Being Processed</h4>
                        {customStatus === 'processing' && (
                          <span className="bg-amber-100/80 text-[#C68E65] text-[9px] px-2.5 py-0.5 rounded-full font-mono font-bold animate-pulse uppercase tracking-wider">
                            Searching ledger...
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500">
                        The workshop is checking raw material stock (natural rubber crepe, custom buckle pins, size {orderCreated.items[0]?.selectedSize || 41} sole boards) on the backend ledger.
                      </p>
                    </div>
                  </div>

                  {/* Step 2: Order Confirmed (Accepted) */}
                  <div className="flex gap-4 items-start relative pb-4 border-l-2 border-neutral-150 pl-6 ml-3">
                    <span className={`absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      customStatus === 'processing'
                        ? 'bg-white text-neutral-300 border-neutral-200'
                        : customStatus === 'accepted'
                          ? 'bg-neutral-950 text-white border-neutral-950 animate-bounce'
                          : 'bg-emerald-600 text-white border-emerald-600'
                    }`}>
                      {customStatus === 'processing' ? '2' : customStatus === 'accepted' ? '2' : '✓'}
                    </span>
                    <div className="space-y-1">
                      <h4 className={`text-xs font-bold uppercase tracking-wider ${
                        customStatus === 'processing' ? 'text-neutral-405 text-neutral-405 text-neutral-400' : 'text-neutral-800'
                      }`}>
                        2. Confirmed from Backend (Order Accepted)
                      </h4>
                      <div className="text-xs text-neutral-550 text-neutral-500">
                        {customStatus === 'processing' ? (
                          <span className="italic text-neutral-400">Awaiting master slipper smith validation...</span>
                        ) : (
                          <span className="text-emerald-700 font-medium flex items-center gap-1.5 animate-fade-in font-mono">
                            <Check size={11} className="font-bold stroke-[3px]" /> Checked & Confirmed! Custom soles and calf skins locked on the workspace.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Secure Deposit Payment */}
                  <div className={`flex gap-4 items-start relative pb-4 pl-6 ml-3 ${customStatus === 'preparing' ? 'border-l-2 border-neutral-150' : ''}`}>
                    <span className={`absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      customStatus === 'preparing'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : customStatus === 'accepted'
                          ? 'bg-[#C68E65] text-white border-[#C68E65] font-extrabold animate-pulse'
                          : 'bg-white text-neutral-300 border-neutral-200'
                    }`}>
                      {customStatus === 'preparing' ? '✓' : '3'}
                    </span>
                    <div className="space-y-2.5 w-full">
                      <h4 className={`text-xs font-bold uppercase tracking-wider ${
                        customStatus === 'processing' ? 'text-neutral-400' : 'text-neutral-800'
                      }`}>
                        3. Secure Deposit Payment
                      </h4>
                      
                      {customStatus === 'processing' ? (
                        <p className="text-xs text-neutral-400 italic font-mono text-[11px]">Unlocks instantly once backend checks conclude.</p>
                      ) : customStatus === 'accepted' ? (
                        <div className="bg-neutral-50 border border-neutral-200/80 p-4 sm:p-5 rounded-2xl space-y-3.5 animate-fade-in">
                          <p className="text-xs text-neutral-600 leading-relaxed">
                            Bespoke designs require verification deposits. Please settle <span className="font-mono font-bold text-[#C68E65] text-sm">{formatNaira(orderCreated.total)}</span> to begin direct premium handcrafting:
                          </p>
                          
                          {/* Payment tabs inside custom stepper */}
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setCustomPaymentMethod('transfer')}
                              className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                                customPaymentMethod === 'transfer'
                                  ? 'border-neutral-950 bg-neutral-950 text-white'
                                  : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'
                              }`}
                            >
                              <Landmark size={12} />
                              <span className="text-[10px] font-bold font-mono">Bank Transfer</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setCustomPaymentMethod('card')}
                              className={`p-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                                customPaymentMethod === 'card'
                                  ? 'border-neutral-950 bg-neutral-950 text-white'
                                  : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400'
                              }`}
                            >
                              <CreditCard size={12} />
                              <span className="text-[10px] font-bold font-mono">Debit Card</span>
                            </button>
                          </div>

                          {/* Options details */}
                          {customPaymentMethod === 'transfer' ? (
                            <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-1 font-mono text-[10px]">
                              <div className="flex justify-between"><span className="text-neutral-400">Bank Name:</span> <span className="font-bold text-neutral-800">Zenith Bank Plc</span></div>
                              <div className="flex justify-between"><span className="text-neutral-400">Account No:</span> <span className="font-bold text-neutral-800">1018247923</span></div>
                              <div className="flex justify-between"><span className="text-neutral-400">Acc Holder:</span> <span className="font-bold text-[#C68E65]">Just Simple Wears Co.</span></div>
                            </div>
                          ) : (
                            <div className="bg-white p-3 rounded-xl border border-[#FAF9F6] space-y-1.5">
                              <input
                                type="text"
                                placeholder="Bespoke Depositor Name"
                                className="w-full px-2.5 py-1.5 bg-neutral-50 focus:bg-white border border-neutral-200 text-xs rounded-lg focus:outline-none focus:border-neutral-900"
                                value={cardHolder}
                                onChange={(e) => setCardHolder(e.target.value)}
                              />
                              <input
                                type="text"
                                placeholder="Debit Card Number"
                                className="w-full px-2.5 py-1.5 bg-neutral-50 focus:bg-white border border-neutral-200 text-xs rounded-lg focus:outline-none font-mono"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                              />
                            </div>
                          )}

                          <button
                            type="button"
                            disabled={customIsPaying}
                            onClick={() => {
                              setCustomIsPaying(true);
                              setTimeout(() => {
                                setCustomIsPaying(false);
                                setCustomStatus('preparing');
                                const updatedOrder: Order = { ...orderCreated, status: 'preparing' };
                                setOrderCreated(updatedOrder);
                                onOrderSuccess(updatedOrder); // Update state to preparing in parent!
                              }, 1805);
                            }}
                            className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white font-mono text-[10.5px] py-3.5 rounded-xl font-bold uppercase tracking-widest transition-all duration-305 flex items-center justify-center gap-2 cursor-pointer shadow-md select-none"
                          >
                            {customIsPaying ? (
                              <>
                                <RefreshCw size={13} className="animate-spin text-white" />
                                Validating Ledger Funds...
                              </>
                            ) : (
                              <>
                                <Check size={13} strokeWidth={2.5} />
                                Confirm Payment Made
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-emerald-700 font-medium flex items-center gap-1.5 animate-fade-in font-mono">
                          <Check size={10} className="stroke-[3px]" /> Deposit successfully processed and authorized!
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Step 4: Order is being Prepared */}
                  <div className="flex gap-4 items-start relative pl-6 ml-3">
                    <span className={`absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                      customStatus === 'preparing'
                        ? 'bg-[#C68E65] text-white border-[#C68E65] animate-bounce'
                        : 'bg-white text-neutral-300 border-neutral-200'
                    }`}>
                      4
                    </span>
                    <div className="space-y-1">
                      <h4 className={`text-xs font-bold uppercase tracking-wider ${
                        customStatus === 'preparing' ? 'text-[#C68E65]' : 'text-neutral-400'
                      }`}>
                        4. Order is Being Prepared
                      </h4>
                      <p className="text-xs text-neutral-500 pb-2">
                        {customStatus === 'preparing' ? (
                          <span className="text-emerald-700 font-medium flex items-center gap-1 animate-fade-in">
                            <Sparkles size={11} className="text-[#C68E65]" /> Material selection is underway. Craft smiths are preparing suede sole layers!
                          </span>
                        ) : (
                          <span className="italic text-neutral-400">Triggers instantly once deposit payment cleared.</span>
                        )}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Final step navigation details */}
                {customStatus === 'preparing' && (
                  <div className="space-y-3 pt-2 border-t border-neutral-100 animate-fade-in">
                    <button
                      type="button"
                      onClick={handleFinishAndTrack}
                      className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white py-3.5 px-6 rounded-xl font-mono text-xs tracking-widest font-bold uppercase transition-colors inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    >
                      <Sparkles size={14} className="text-amber-300 animate-spin" />
                      Trace Custom Handmade Steps Live
                    </button>
                    
                    <p className="text-[10px] text-neutral-400 text-center font-mono">
                      Make sure to copy your Tracking ID: <span className="text-neutral-850 font-bold bg-[#FAF9F6] border border-neutral-150 py-0.5 px-2 rounded-md">{orderCreated.id}</span>
                    </p>
                  </div>
                )}

              </div>
            ) : (
              /* STANDARD CATALOG ORDER SUCCESS RECEIPT */
              <div className="p-8 sm:p-12 text-center space-y-7" id="checkout-success-pane">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-center border border-emerald-100 shadow-sm animate-bounce">
                  <Check size={32} />
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
                    Secure Bank Verification Approved
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                    Handcrafting Scheduled!
                  </h2>
                  <p className="text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed">
                    Congratulations, your order is locked in! The master shoemakers at Just Simple Wears are preparing their materials.
                  </p>
                </div>

                {/* Exquisite Receipt Box */}
                <div className="bg-[#FAF9F6] border border-neutral-150/60 p-5 rounded-2xl max-w-sm mx-auto text-left font-mono text-xs space-y-3.5 divide-y divide-neutral-200/50">
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold text-neutral-800">
                      <span>Receipt No:</span>
                      <span>{orderCreated.id}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400 text-[10px]">
                      <span>Timestamp:</span>
                      <span>{new Date(orderCreated.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="pt-3.5 space-y-1">
                    <span className="font-bold text-neutral-700 block uppercase text-[10px]">Delivery Consignee:</span>
                    <p className="text-neutral-600 not-italic leading-normal">
                      {orderCreated.customerName}<br />
                      {orderCreated.address}, {orderCreated.state}
                    </p>
                  </div>

                  <div className="pt-3.5 space-y-1">
                    <span className="font-bold text-neutral-700 block uppercase text-[10px]">Items Purchased:</span>
                    {orderCreated.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-neutral-600 text-[11px]">
                        <span>
                          {it.product ? it.product.name : 'Bespoke Custom Slippers'} (Size {it.selectedSize}) x {it.quantity}
                        </span>
                        <span>
                          {formatNaira(it.product ? it.product.price * it.quantity : it.customDesign!.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3.5 flex justify-between font-bold text-neutral-900 text-sm">
                    <span>Grand Total Paid:</span>
                    <span className="text-[#C68E65]">{formatNaira(orderCreated.total)}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleFinishAndTrack}
                    className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white py-3.5 px-6 rounded-xl font-mono text-xs tracking-widest font-bold uppercase transition-transform inline-flex items-center justify-center gap-2 shadow-lg"
                    id="success-track-btn"
                  >
                    <Sparkles size={14} className="text-amber-300 animate-pulse" />
                    Auto-Load & Track Live Production State
                  </button>
                  
                  <p className="text-[10px] text-neutral-400 font-mono">
                    Make sure to copy your Tracking ID: <span className="text-neutral-800 font-bold bg-neutral-100 py-0.5 px-2 rounded-sm">{orderCreated.id}</span>
                  </p>
                </div>
              </div>
            )
          ) : (
            /* PHASE B: CHECKOUT FORM AND SECURE BILLING DETAILS */
            <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 md:grid-cols-12" id="checkout-form">
              
              {/* Left Side: Delivery Details Form Input Sections */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight">
                    Secure Checkout
                  </h2>
                  <p className="text-xs text-neutral-500 font-mono">
                    Artisan handmade slippers right to your doorstep.
                  </p>
                </div>

                {formError && (
                  <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-mono flex items-center gap-2 animate-fade-in" id="checkout-form-error">
                    <AlertCircle size={15} className="shrink-0 text-rose-500" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="space-y-4">
                  
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Chioma Adebayo"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800"
                      id="input-fullname"
                    />
                  </div>

                  {/* Contact details */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="chioma@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800"
                        id="input-email"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="080 1234 5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800"
                        id="input-phone"
                      />
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Full Delivery Address
                    </label>
                    <textarea
                      required
                      placeholder="Flat 5, Rose Terrace, adjacent Zenith Bank, Lekki Phase 1"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800 resize-none"
                      id="input-address"
                    />
                  </div>

                  {/* Nigerian State Selection */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block flex items-center justify-between">
                      <span>Logistics Delivery State (Nigeria)</span>
                      <span className="text-[#C68E65] font-semibold">{formatNaira(sDeliveryFee)}</span>
                    </label>
                    <select
                      value={selectedStateIdx}
                      onChange={(e) => setSelectedStateIdx(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800"
                      id="input-state"
                    >
                      {states.map((st, i) => (
                        <option key={st.name} value={i}>
                          {st.name} — {st.tag} ({formatNaira(st.fee)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Custom Order Notes */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                      Logistics Packaging Notes (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="E.g. Call before arrival, leave slippers with security gates..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-neutral-800"
                      id="input-notes"
                    />
                  </div>

                </div>
              </div>

              {/* Right Side: Order Summary & Secured Simulated Payment Gateways */}
              <div className="md:col-span-5 p-6 sm:p-8 bg-neutral-50 border-l border-neutral-150-100 flex flex-col justify-between space-y-5">
                
                {/* Visual Order review */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                    Product Summary
                  </span>
                  
                  <div className="max-h-32 overflow-y-auto space-y-2.5 pr-1">
                    {cartItems.map((c) => (
                      <div key={c.id} className="text-xs border-b border-neutral-100/50 pb-1.5 last:border-0 last:pb-0 space-y-0.5">
                        <div className="flex justify-between items-center text-neutral-700">
                          <span className="truncate max-w-[150px] font-medium font-serif">
                            {c.product ? c.product.name : 'Bespoke Slipper design'}
                          </span>
                          <span className="font-mono text-[10px] text-neutral-400">
                            Qty {c.quantity} • EU {c.selectedSize}
                          </span>
                        </div>
                        {c.notes && (
                          <div className="text-[9px] text-amber-700 italic font-mono truncate">
                            Note: "{c.notes}"
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <hr className="border-neutral-200" />

                  {/* Dynamic checkout calculations */}
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-neutral-500">
                      <span>Subtotal:</span>
                      <span>{formatNaira(sSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>Shipping:</span>
                      <span>{formatNaira(sDeliveryFee)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-neutral-900 border-t border-neutral-200 pt-1.5 text-sm">
                      <span>Grand Total:</span>
                      <span className="text-[#C68E65]">{formatNaira(sTotal)}</span>
                    </div>
                  </div>
                </div>

                {/* SECURED SIMULATED PAYMENT CHOICE */}
                {isCustomOrder ? (
                  /* BESPOKE CUSTOM REVIEW AND SUBMIT PANEL */
                  <div className="space-y-4">
                    <div className="p-4 bg-amber-50/70 border border-amber-100 rounded-2xl space-y-2.5">
                      <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-widest block flex items-center gap-1.5">
                        <Sparkles size={11} className="animate-spin text-[#C68E65]" /> Bespoke Workshop Review
                      </span>
                      <p className="text-[11px] leading-relaxed text-amber-900/85">
                        Bespoke slide combinations require layout checking. Our master shoe smiths trace workshop material records (natural sole blocks, sizing-lasts and specialized metal stamps) before accepting initial payments.
                      </p>
                      <ul className="text-[10px] space-y-1 text-amber-800 font-mono">
                        <li>✓ Step 1: Submit size specs for review</li>
                        <li>✓ Step 2: Instant backend stock confirm</li>
                        <li>✓ Step 3: Settle the deposit payment</li>
                        <li>✓ Step 4: Move slipper to preparing status</li>
                      </ul>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white font-mono text-xs tracking-widest font-bold py-3.5 px-6 rounded-xl uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md border border-[#1C1C1D] hover:border-[#C68E65] disabled:bg-neutral-300 disabled:border-neutral-300 disabled:cursor-not-allowed cursor-pointer"
                      id="submit-payment-btn"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw size={14} className="animate-spin text-white" />
                          Submitting Design Spec...
                        </>
                      ) : (
                        <>
                          Submit Bespoke Spec • {formatNaira(sTotal)}
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                    Secured Payment Gateways
                  </span>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('transfer')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                        paymentMethod === 'transfer'
                          ? 'border-neutral-950 bg-neutral-950 text-white'
                          : 'border-neutral-250 bg-white text-neutral-600 hover:border-neutral-400'
                      }`}
                      id="pay-transfer-btn"
                    >
                      <Landmark size={15} />
                      <span className="text-[10px] font-bold font-mono">Bank Transfer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center ${
                        paymentMethod === 'card'
                          ? 'border-neutral-950 bg-neutral-950 text-white'
                          : 'border-neutral-250 bg-white text-neutral-600 hover:border-neutral-400'
                      }`}
                      id="pay-card-btn"
                    >
                      <CreditCard size={15} />
                      <span className="text-[10px] font-bold font-mono">Debit Card</span>
                    </button>
                  </div>

                  {/* Option display widgets */}
                  {paymentMethod === 'transfer' ? (
                    <div className="p-3.5 bg-white border border-neutral-200/60 rounded-xl space-y-2 text-neutral-700">
                      <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase flex items-center gap-1">
                        <AlertCircle size={10} className="text-[#C68E65]" /> Instructions:
                      </span>
                      <p className="text-[10.5px] leading-relaxed text-neutral-500">
                        Transfer the exact amount <span className="text-neutral-900 font-bold font-mono">{formatNaira(sTotal)}</span> to the secure corporate gateway below:
                      </p>
                      <div className="bg-[#FAF9F6] p-2.5 rounded-lg border border-[#E6DEC9] text-xs font-mono space-y-1">
                        <div className="flex justify-between"><span className="text-neutral-400">Bank Name:</span> <span className="font-bold text-neutral-850">Zenith Bank Nigeria Ltd</span></div>
                        <div className="flex justify-between"><span className="text-neutral-400">Account No:</span> <span className="font-bold text-neutral-850">1018247923</span></div>
                        <div className="flex justify-between"><span className="text-neutral-400">Acc Holder:</span> <span className="font-bold text-neutral-850">Just Simple Wears Co.</span></div>
                      </div>
                      <p className="text-[9px] text-[#C68E65] font-mono">
                        Our merchant portal auto-verifies transfers instantly once you click Complete below.
                      </p>
                    </div>
                  ) : (
                    <div className="p-3.5 bg-white border border-neutral-200/60 rounded-xl space-y-2.5">
                      <span className="text-[10px] font-mono font-bold text-[#C68E65] uppercase tracking-wide flex items-center gap-1">
                        🔒 Safe Debit Card Processing
                      </span>
                      <div className="space-y-2">
                        <input
                          type="text"
                          required={paymentMethod === 'card'}
                          placeholder="Cardholder Full Name"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-[11px] bg-neutral-50 border border-neutral-200 rounded-md focus:outline-none focus:border-neutral-900 text-neutral-800"
                          id="card-holder-input"
                        />
                        <input
                          type="text"
                          required={paymentMethod === 'card'}
                          placeholder="Card Number: 4321 •••• •••• ••••"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9]/g, '').replace(/(.{4})/g, '$1 ').trim())}
                          className="w-full px-2.5 py-1.5 text-[11px] bg-neutral-50 border border-neutral-200 rounded-md focus:outline-none focus:border-neutral-900 text-neutral-800 font-mono"
                          id="card-number-input"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required={paymentMethod === 'card'}
                            placeholder="Expiry (MM/YY)"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-2.5 py-1.5 text-[11px] bg-neutral-50 border border-neutral-200 rounded-md focus:outline-none focus:border-neutral-900 text-neutral-800 font-mono"
                            id="card-expiry-input"
                          />
                          <input
                            type="password"
                            required={paymentMethod === 'card'}
                            placeholder="CVV (3 Digits)"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full px-2.5 py-1.5 text-[11px] bg-neutral-50 border border-neutral-200 rounded-md focus:outline-none focus:border-neutral-900 text-neutral-800 font-mono"
                            id="card-cvv-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Checkout Trigger */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#1C1C1D] hover:bg-[#C68E65] text-white font-mono text-xs tracking-widest font-bold py-3.5 px-6 rounded-xl uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md border border-[#1C1C1D] hover:border-[#C68E65] disabled:bg-neutral-300 disabled:border-neutral-300 disabled:cursor-not-allowed cursor-pointer"
                  id="submit-payment-btn"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw size={14} className="animate-spin text-white" />
                      Authorized Pay Verification...
                    </>
                  ) : (
                    <>
                      Secure Complete Order • {formatNaira(sTotal)}
                    </>
                  )}
                </button>
              </>
            )}

          </div>

            </form>
          )}

        </div>
    </div>
  );
}
