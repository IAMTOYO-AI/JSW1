import React, { useState } from 'react';
import { Search, MapPin, Calendar, Clock, Sparkles, CheckCircle2, Circle, Truck, Package, Hammer, ShoppingBag } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  orders: Order[];
  onUpdateOrder?: (updated: Order) => void;
}

export default function OrderTracker({ orders, onUpdateOrder }: OrderTrackerProps) {
  const [searchId, setSearchId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Sync trackedOrder state if orders list updates from outside!
  React.useEffect(() => {
    if (trackedOrder) {
      const liveOrder = orders.find((o) => o.id === trackedOrder.id);
      if (liveOrder && liveOrder.status !== trackedOrder.status) {
        setTrackedOrder(liveOrder);
      }
    }
  }, [orders, trackedOrder]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const code = searchId.trim().toUpperCase();
    const found = orders.find((o) => o.id === code || o.id.toLowerCase() === code.toLowerCase());
    
    setTrackedOrder(found || null);
    setHasSearched(true);
  };

  // Check if tracked order contains custom items
  const isCustomOrder = trackedOrder ? trackedOrder.items.some((item) => !!item.customDesign) : false;

  const currentSteps = isCustomOrder ? [
    {
      status: 'processing' as const,
      label: 'Order Processing',
      desc: 'The workshop is reviewing sizing boards, monogram spacing, and raw material stocks on the backend ledger.',
      icon: <FileTextIcon />
    },
    {
      status: 'accepted' as const,
      label: 'Order Accepted',
      desc: 'Backend artisans approved layout specs! Slipper blueprint verified and awaiting deposit settlement.',
      icon: <CheckShieldIcon />
    },
    {
      status: 'preparing' as const,
      label: 'Order is Being Prepared',
      desc: 'Deposit successfully cleared over corporate transit router. Bespoke materials are cut and prepared for handcrafting.',
      icon: <CheckShieldIcon />
    },
    {
      status: 'handcrafting' as const,
      label: 'Workspace Handcrafting',
      desc: 'Natural rubber crepe soles are adaptation-assembled. Straps double-stitched and monogram stamped.',
      icon: <Hammer icon="text" />
    },
    {
      status: 'quality_check' as const,
      label: 'Quality & Flatness Audit',
      desc: 'Tensile tests passed. Edge wax layers dried. Slipper packed in canvas travel carry bags.',
      icon: <CheckShieldIcon />
    },
    {
      status: 'with_courier' as const,
      label: 'With Logistics Courier',
      desc: 'Picked up by GIG Logistics. Package heading to regional delivery hub.',
      icon: <TruckIcon />
    },
    {
      status: 'delivered' as const,
      label: 'Cozy Delivered',
      desc: 'Handed over to consignee. Step off in simple custom handcrafted luxury!',
      icon: <ShoppingBagIcon />
    }
  ] : [
    {
      status: 'received' as const,
      label: 'Order Registered',
      desc: 'Corporate deposit confirmed. Handcrafting queued at the Lagos workshop benches.',
      icon: <FileTextIcon />
    },
    {
      status: 'handcrafting' as const,
      label: 'Handcrafting & Embossing',
      desc: 'Cutters are slicing calf leathers. Custom brass monogram plates are heated for lettering foil press.',
      icon: <Hammer icon="text" />
    },
    {
      status: 'quality_check' as const,
      label: 'Quality & Flatness Audit',
      desc: 'Tensile tests passed. Edge wax layers dried. Slipper packed in canvas travel carry bags.',
      icon: <CheckShieldIcon />
    },
    {
      status: 'with_courier' as const,
      label: 'With Logistics Courier',
      desc: 'Picked up by GIG Logistics. Package heading to regional delivery hub.',
      icon: <TruckIcon />
    },
    {
      status: 'delivered' as const,
      label: 'Cozy Delivered',
      desc: 'Handed over to consignee. Step off in simple handcrafted luxury!',
      icon: <ShoppingBagIcon />
    }
  ];

  // Get index representing current order status
  const getStatusIndex = (currentStatus: OrderStatus): number => {
    return currentSteps.findIndex((step) => step.status === currentStatus);
  };

  // Format currency
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="order-tracker-workspace">
      
      {/* Search Header Banner */}
      <div className="bg-[#FAF9F6] border border-neutral-150/60 rounded-3xl p-6 sm:p-10 text-center space-y-4">
        <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
          Artisan Trace System
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
          Track Your Slippers Handmade Journey
        </h2>
        <p className="text-sm text-neutral-500 max-w-lg mx-auto leading-relaxed">
          Input your unique Order Tracking Code (e.g., <span className="font-bold underline text-neutral-700">JSW-9021</span> or <span className="font-bold underline text-neutral-700">JSW-8472</span>) below to trace exactly which craft station your footwear is currently on.
        </p>

        {/* Input Box */}
        <form onSubmit={handleTrack} className="max-w-md mx-auto flex gap-2 pt-2">
          <input
            type="text"
            placeholder="E.g. JSW-9021"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="flex-1 px-4 py-3 bg-white border border-neutral-200 focus:border-neutral-900 rounded-xl focus:outline-none text-sm placeholder-neutral-300 tracking-wider uppercase font-mono font-semibold"
            id="tracker-search-input"
          />
          <button
            type="submit"
            className="bg-[#1C1C1D] hover:bg-[#C68E65] text-white px-5 py-3 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-colors flex items-center gap-1.5 cursor-pointer"
            id="tracker-search-btn"
          >
            <Search size={14} /> Trace
          </button>
        </form>
      </div>

      {/* TRACKING TIMELINE DISPLAY */}
      {hasSearched && (
        <div className="bg-white border border-neutral-100 rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-in" id="tracker-result-section">
          {trackedOrder ? (
            <>
              {/* Core Trace Info Card */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-150-100/50">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-neutral-400 block">ORDER DEPOSIT SLIP</span>
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-extrabold text-neutral-900 text-lg">{trackedOrder.id}</span>
                    <span className="text-xs bg-[#EFEBE4] text-[#C68E65] py-0.5 px-2 rounded-full font-mono font-bold">
                      {currentSteps[getStatusIndex(trackedOrder.status)].label}
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500 block">
                    Assigned: {trackedOrder.customerName} | State: {trackedOrder.state}
                  </span>
                </div>
                <div className="sm:text-right font-mono text-xs text-neutral-500 space-y-0.5">
                  <span className="block"><Calendar size={11} className="inline mr-1 text-neutral-400" /> {new Date(trackedOrder.createdAt).toLocaleDateString()}</span>
                  <span className="block"><Clock size={11} className="inline mr-1 text-neutral-400" /> Total value: <span className="font-bold text-[#C68E65]">{formatNaira(trackedOrder.total)}</span></span>
                </div>
              </div>

              {/* Dynamic steps timeline */}
              <div className="space-y-6 pt-2">
                <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest block">
                  Artisan Production Steps History
                </span>

                <div className="relative border-l-2 border-neutral-150 pl-6 ml-3.5 space-y-8">
                  {currentSteps.map((step, idx) => {
                    const currentIdx = getStatusIndex(trackedOrder.status);
                    const isCompleted = idx < currentIdx;
                    const isActive = idx === currentIdx;
                    const isPending = idx > currentIdx;

                    return (
                      <div key={step.status} className="relative" id={`timeline-step-${step.status}`}>
                        {/* Custom Dot Pin Indicator */}
                        <span className={`absolute -left-[35px] top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] ${
                          isCompleted
                            ? 'bg-emerald-600 border-emerald-650 text-white'
                            : isActive
                              ? 'bg-neutral-950 border-neutral-950 text-white animate-pulse'
                              : 'bg-white border-neutral-200 text-neutral-400'
                        }`}>
                          {isCompleted ? <CheckCircle2 size={13} strokeWidth={2.5} /> : (idx + 1)}
                        </span>

                        <div className="space-y-1">
                          <h3 className={`text-sm font-bold tracking-tight flex items-center gap-1.5 ${
                            isActive ? 'text-neutral-905 font-extrabold' : isCompleted ? 'text-neutral-800' : 'text-neutral-400'
                          }`}>
                            {step.label}
                            {isActive && (
                              <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C68E65] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C68E65]"></span>
                              </span>
                            )}
                          </h3>
                          <p className={`text-xs leading-relaxed ${isActive ? 'text-neutral-600 font-medium' : isCompleted ? 'text-neutral-500' : 'text-neutral-400'}`}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* INTERACTIVE WORKSHOP BACKEND SIMULATOR CONTROLS */}
              {onUpdateOrder && (
                <div className="p-4 sm:p-5 bg-amber-50/40 border border-amber-100 rounded-2xl space-y-3.5 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#C68E65] flex items-center gap-1.5 uppercase tracking-wide">
                      <Sparkles size={11} className="animate-pulse text-[#C68E65]" /> Workshop Simulator Terminal
                    </span>
                    <span className="text-[9px] bg-[#C68E65]/10 text-[#C68E65] font-mono py-0.5 px-2 rounded-md font-bold uppercase transition-all">
                      Artisan Backend Controls
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-neutral-500 font-sans">
                    Since this is a simulated e-commerce sandboxed workshop, use these interactive backend buttons to advance the footwear production state and test out standard vs bespoke dual checkout paths!
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {/* CUSTOM SLEEVE CONTROLS */}
                    {isCustomOrder ? (
                      <>
                        {trackedOrder.status === 'processing' && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated: Order = { ...trackedOrder, status: 'accepted' };
                              setTrackedOrder(updated);
                              onUpdateOrder(updated);
                            }}
                            className="bg-[#C68E65] hover:bg-neutral-900 text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm animate-pulse"
                            id="sim-accept-btn"
                          >
                            ✓ Accept Order Monograms & Sizes (Move to Accepted)
                          </button>
                        )}
                        {trackedOrder.status === 'accepted' && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated: Order = { ...trackedOrder, status: 'preparing' };
                              setTrackedOrder(updated);
                              onUpdateOrder(updated);
                            }}
                            className="bg-neutral-900 hover:bg-[#C68E65] text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                            id="sim-pay-btn"
                          >
                            ₦ Settle Deposit Payment (Move to Preparing)
                          </button>
                        )}
                        {trackedOrder.status === 'preparing' && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated: Order = { ...trackedOrder, status: 'handcrafting' };
                              setTrackedOrder(updated);
                              onUpdateOrder(updated);
                            }}
                            className="bg-amber-600 hover:bg-neutral-900 text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                            id="sim-craft-custom-btn"
                          >
                            ⚒ Cut & Assemble Leathers (Move to Handcrafting)
                          </button>
                        )}
                      </>
                    ) : null}

                    {/* COMMON MOVEMENT CONTROLS */}
                    {(trackedOrder.status === 'received' || (!isCustomOrder && trackedOrder.status === 'processing')) && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated: Order = { ...trackedOrder, status: 'handcrafting' };
                          setTrackedOrder(updated);
                          onUpdateOrder(updated);
                        }}
                        className="bg-neutral-900 hover:bg-[#C68E65] text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                        id="sim-craft-std-btn"
                      >
                        ⚒ Start Upper Cutting & Embossing (Move to Handcrafting)
                      </button>
                    )}

                    {trackedOrder.status === 'handcrafting' && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated: Order = { ...trackedOrder, status: 'quality_check' };
                          setTrackedOrder(updated);
                          onUpdateOrder(updated);
                        }}
                        className="bg-emerald-600 hover:bg-neutral-900 text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                        id="sim-qa-btn"
                      >
                        ✓ Confirm Quality Audit Pass (Move to Quality Audit)
                      </button>
                    )}

                    {trackedOrder.status === 'quality_check' && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated: Order = { ...trackedOrder, status: 'with_courier' };
                          setTrackedOrder(updated);
                          onUpdateOrder(updated);
                        }}
                        className="bg-blue-600 hover:bg-neutral-900 text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                        id="sim-courier-btn"
                      >
                        🚚 Dispatch to GIG Express Courier (Move to Transit)
                      </button>
                    )}

                    {trackedOrder.status === 'with_courier' && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated: Order = { ...trackedOrder, status: 'delivered' };
                          setTrackedOrder(updated);
                          onUpdateOrder(updated);
                        }}
                        className="bg-indigo-600 hover:bg-neutral-900 text-white font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                        id="sim-deliver-btn"
                      >
                        📦 Slipper Delivery Handover Confirmed (Mark Delivered)
                      </button>
                    )}

                    {/* Restart Loop */}
                    {trackedOrder.status === 'delivered' && (
                      <button
                        type="button"
                        onClick={() => {
                          const resetStatus = isCustomOrder ? 'processing' : 'received';
                          const updated: Order = { ...trackedOrder, status: resetStatus };
                          setTrackedOrder(updated);
                          onUpdateOrder(updated);
                        }}
                        className="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200 font-mono text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg tracking-wider transition-all cursor-pointer shadow-sm"
                        id="sim-reset-btn"
                      >
                        ↺ Reset Production Cycle Loops
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Item details lists inside tracker */}
              <div className="pt-4 border-t border-neutral-100">
                <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block mb-3">
                  Craft Components Included
                </span>
                <div className="space-y-2.5">
                  {trackedOrder.items.map((item, index) => {
                    const isCustom = !!item.customDesign;
                    return (
                      <div key={index} className="flex justify-between items-center text-xs text-neutral-700 bg-neutral-50/50 p-2.5 rounded-xl border border-neutral-100">
                        <div className="space-y-0.5 max-w-[280px]">
                          <span className="font-bold flex items-center gap-1">
                            {isCustom ? 'Bespoke Custom Designed Slippers' : item.product?.name}
                            {isCustom && <Sparkles size={11} className="text-[#C68E65]" />}
                          </span>
                          {isCustom && (
                            <span className="text-[10px] text-neutral-400 block leading-normal">
                              Upper Finish: {item.customDesign?.strapColor} ({item.customDesign?.material}) | Monogram: "{item.customDesign?.monogramText || 'None'}" ({item.customDesign?.monogramStyle})
                            </span>
                          )}
                          {item.notes && (
                            <span className="text-[10px] text-amber-600 block leading-normal mt-0.5 font-medium font-sans">
                              Instruction Notes: "{item.notes}"
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-neutral-500 font-bold">
                          EU size {item.selectedSize} x Qty {item.quantity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8 space-y-3" id="tracker-not-found">
              <span className="text-4xl">🔍</span>
              <h3 className="font-serif text-lg font-bold text-neutral-800">Tracking Code Not Found</h3>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                Double-check your spelling! Enter code with prefix "JSW-" and 4 digits (e.g. <span className="text-neutral-600 font-bold underline">JSW-9021</span>). Note: freshly checkout orders generate automatic codes immediately.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Suggested Test codes drawer always available beneath */}
      <div className="bg-[#FAF9F6] border border-neutral-100 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="font-bold text-neutral-800 font-serif">Quick Test Tracing Slots</span>
          <p className="text-[11px] text-neutral-400">Click a seeded slot to instantly load active production cycles in real-time!</p>
        </div>
        <div className="flex gap-2">
          {orders.map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setSearchId(o.id);
                setTrackedOrder(o);
                setHasSearched(true);
              }}
              className="bg-white border border-neutral-200 px-3 py-1.5 rounded-lg text-[10.5px] font-mono hover:border-neutral-800 transition-colors uppercase font-bold"
              id={`shortcut-track-${o.id}`}
            >
              Trace {o.id} ({o.status === 'with_courier' ? 'In Transit' : 'Handcrafting'})
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

// Icons
function FileTextIcon() {
  return <Clock size={12} />;
}

function CheckShieldIcon() {
  return <CheckCircle2 size={12} />;
}

function TruckIcon() {
  return <Truck size={12} />;
}

function ShoppingBagIcon() {
  return <Package size={12} />;
}
