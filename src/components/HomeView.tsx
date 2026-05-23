import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, BookOpen, Heart, Calendar, ChevronRight, Star, Copy, Check, Shirt, HelpCircle, Sliders, Scissors, Quote } from 'lucide-react';
import { Product } from '../types';

interface HomeViewProps {
  setActiveTab: (tab: 'home' | 'shop' | 'builder' | 'tracker' | 'about' | 'coming-soon') => void;
  setSelectedCategory: (cat: any) => void;
  products: Product[];
  onOpenProductDetails: (product: Product) => void;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
}

export default function HomeView({
  setActiveTab,
  setSelectedCategory,
  products,
  onOpenProductDetails,
}: HomeViewProps) {
  // Hero slide index
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Custom monogram initial on the interactive banner
  const [stampInitials, setStampInitials] = useState('JSW');
  const [foilStyle, setFoilStyle] = useState<'gold' | 'silver' | 'blind'>('gold');

  // Handcrafted Footwear Anatomy Selector Zone
  const [activeAnatomyZone, setActiveAnatomyZone] = useState<'strap' | 'footbed' | 'monogram' | 'outsole'>('strap');

  // Blog article modal reader state
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  // User submission feedback review
  const [userReview, setUserReview] = useState({ name: '', location: '', text: '', rating: 5, item: 'Double-Strap Slide' });
  const [reviewsList, setReviewsList] = useState([
    {
      name: 'Femi Adebayo',
      location: 'Lekki Phase 1, Lagos',
      text: 'The leather quality is absolutely top-tier! It was the highlight of mine at a Sunday brunch. The insoles are incredibly soft, with zero discomfort. No other brand matches this level of craftsmanship.',
      rating: 5,
      date: 'May 20, 2026',
      item: 'Resort Linen Shirt & Loafers'
    },
    {
      name: 'Chioma Obi',
      location: 'Enugu, Nigeria',
      text: 'I bought the double-strap custom slides and they are absolutely flawless! The gold monogram initials are crisply stamped. I constantly get compliments whenever I wear them.',
      rating: 5,
      date: 'May 16, 2026',
      item: 'Custom Monogram Sandal'
    },
    {
      name: 'Yusuf Dasuki',
      location: 'Kano, Nigeria',
      text: 'Excellent customer service. They sent sizing confirmations before shipping. GIG logistics delivered straight to my door in Kano without any delays.',
      rating: 5,
      date: 'May 12, 2026',
      item: 'Chic Comfort Leather Slides'
    }
  ]);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Auto transition hero banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: 'Premium Handcrafted Platform Slippers & Sandals',
      subtitle: 'VOL. IV / THE SIGNATURE LAGOS COZY LINE',
      description: 'Experience luxury ready-made and custom slippers or sandals meticulously designed in Nigeria. Handcrafted to gracefully navigate city streets and hot tropical weather with soft, cloud-like steps.',
      badge: '100% ORIGINAL NIGERIAN CRAFTSMANSHIP',
      buttonText: 'Shop Slippers & Sandals',
      action: () => {
        setActiveTab('shop');
        setSelectedCategory('all');
      },
      image: '/src/assets/images/hero_footwear_1779460100429.png'
    },
    {
      title: 'Your Monogram, Hot Pressed in Lagos',
      subtitle: 'THE ART OF HERITAGE PRESSING',
      description: 'Avoid plain, generic footwear. Refine your aesthetic on our designer desk. Choose your preferred premium leather finish and select your custom size.',
      badge: 'CUSTOM FOOTWEAR DESIGNER',
      buttonText: 'Start Custom Design',
      action: () => setActiveTab('builder'),
      image: '/src/assets/images/custom_monogram_1779460118014.png'
    }
  ];

  const blogPosts: BlogPost[] = [
    {
      id: 'blog1',
      title: 'Hot Gold Foil Pressing on Suede: Behind the Slipper Cutting Desk',
      excerpt: 'How Lagosian artisans calculate heat thresholds to create deep premium debossing without ever dry-peeling real calf leathers.',
      content: `In the heart of Lagos, the rhythmic thud of the manual hot-stamping lever is a sound of pure precision. Gold foil monogram stamping is an ancient artisanal technique that bridges high fashion branding with personalized craft.\n\nTo achieve the perfect gold signature initials on our slippers, our leathercrafters heat a solid brass cast character block precisely to 115 degrees Celsius. If the brass is even three degrees too cold, the hot-foil film fails to properly bond with the surface lipids of the calf leather. If it climbs too hot, the surrounding leather grain shrinks, scorching the delicate fibers and dulling the signature gold sheen.\n\nOur choice of premium pull-up leather responds gorgeously to this calculated pressure. It releases organic oil tannins back, sealing the monogram edges permanently. This is why a Just Simple Wears engraving never flakes or peels, even through years of dedicated seaside strides.`,
      date: 'May 18, 2026',
      readTime: '4 min read',
      category: 'ARTISTRY',
      image: 'https://images.unsplash.com/photo-1531315630201-bb15abeb1653?q=80&w=600&auto=format&fit=crop',
      author: 'Artisan Adebayo J.'
    },
    {
      id: 'blog2',
      title: 'Resort Threads: How to Coordinate Pure Linen with Bare-Stitch Sandals',
      excerpt: 'Unlock the luxury codes of effortless hot-weather coordination. Styling linen shirts, wide-leg drawers, and luxury slides.',
      content: `Dressing for high humidity requires a clever dialogue between texture and breathing space. Synthetic fabrics trap heat and moisture, while natural fibers work dynamically with your skin to create a cooling micro-climate.\n\nOur latest apparel study explores the elegant pairing of structured, medium-weight Irish flax linens with Vachetta slides. When coordinating these garments, look for soft earthy contrasts. For instance, pair our Ivory Cream slides with deep Charcoal linen trousers, or Tan Gold slides with a pristine bleach-white utility shirt.\n\nKeep the collar open, cuff the trousers slightly above the ankle bone to draw attention to the handselected calfskin strap bindings, and embrace the organic, elegant wrinkles of pure linen. True elegance is never stiff.`,
      date: 'May 14, 2026',
      readTime: '6 min read',
      category: 'STYLING',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      author: 'Olamide Coker (Fashion Stylist)'
    },
    {
      id: 'blog3',
      title: 'Suede Care Masterclass: Preserving the Nap of Velvety Summer Mules',
      excerpt: 'Simple steps to repel Lagosian rain splashes and keep your premium calf suede plush, velvety, and spotlessly immaculate.',
      content: `There is a common misconception that premium calf suede is too fragile for tropical life. Suede is indeed highly absorbent, but with the correct hand techniques, it can easily withstand coastal weather.\n\nFirst, always brush your suede loafers in a single, consistent direction using a soft-bristled crepe brush. Brushing back and forth damages the nap hairs, breaking the smooth velvety texture. Second, should you encounter water splashes along the streets, resist the urge to rub them dry. Instead, absorb the moisture immediately with a dry microfiber cloth, insert cedar shoe trees to retain the shape, and brush once fully dry.\n\nApply our natural beeswax barrier spray once every month to guard against oil and street splashes. Your shoes are built to live, not to be hidden in storage boxes.`,
      date: 'May 08, 2026',
      readTime: '3 min read',
      category: 'CARE GUIDE',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
      author: 'Maverick E. (Head Q.A)'
    }
  ];

  const footwearAnatomy = {
    strap: {
      title: 'Hand-Finished Genuine Leather Straps',
      description: 'Our footwear features straps cut by hand from premium full-grain calfskin leather and velvet suede. The edges are meticulously hand-burnished and sealed to prevent fraying over time, ensuring a luxurious feel against your skin.',
      materials: 'Natural Calf Suede, Waxed Calfskin Leather, Double-Stitched Premium Thread',
      technique: 'Hand-lasting & Double-Seam whipstitching on our custom wooden blocks.',
      image: '/src/assets/images/women_fashion_slides_1779460133875.png'
    },
    footbed: {
      title: 'Cork-Cushion Support Cores',
      description: 'The core of our comfort. Constructed from natural, compressed organic cork granules, it dynamically contours to your foot outline, offering superior orthopedic arch support for prolonged walking.',
      materials: 'Oak Cork Cores, Resilient Memory Foam, Premium Suede Liners',
      technique: 'Steam-shaping and heavy premium mechanical press for maximum durability.',
      image: '/src/assets/images/hero_footwear_1779460100429.png'
    },
    monogram: {
      title: 'Heat-Foil Brass Monogram Stamp',
      description: 'Personalize your footwear with our heat-foil stamping. Using brass character blocks heated to precisely 115°C, we fuse premium gold, silver, or blind foil into the heel lining for an incredible personalized touch.',
      materials: 'Solid Metallic Brass Plates, Professional Hot-Foiling Foils (Gold/Silver/Blind)',
      technique: 'Heavy-lever manual hand press with correct thermal hold time.',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400&auto=format&fit=crop'
    },
    outsole: {
      title: 'Crepe Rubber Outsoles for Lagos Streets',
      description: 'Our foundational layer is made of durable crepe rubber designed to withstand active walking. Formulated with anti-slip ridges, it guarantees reliable traction and noise absorption in all coastal weather conditions.',
      materials: 'Natural Crepe Rubber, Anti-Slip Polyurethane Grains, High-Bond Cement',
      technique: 'Cold-bonding cementation under high-pressure artisan clamping frames.',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&auto=format&fit=crop'
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReview.name || !userReview.text) return;
    
    const formattedDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const newRevObj = {
      name: userReview.name,
      location: userReview.location || 'Nigeria',
      text: userReview.text,
      rating: userReview.rating,
      date: formattedDate,
      item: userReview.item
    };

    setReviewsList([newRevObj, ...reviewsList]);
    setReviewSubmitted(true);
    setUserReview({ name: '', location: '', text: '', rating: 5, item: 'Double-Strap Slide' });
    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4000);
  };

  return (
    <div className="space-y-16" id="homepage-root">
      
      {/* SECTION 1: ELEGANT EDITORIAL HERO BANNER SLIDER */}
      <div className="relative overflow-hidden bg-neutral-900 text-white min-h-[550px] sm:min-h-[620px] flex items-center" id="editorial-hero">
        {/* Background slide images with smooth cross-fade */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-neutral-950/75 mix-blend-multiply z-10" />
          {heroSlides.map((slide, index) => (
            <img
              key={index}
              src={slide.image}
              alt="Just Simple Wears curated fashion editorial"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                currentSlide === index ? 'opacity-100' : 'opacity-0'
              }`}
              referrerPolicy="no-referrer"
            />
          ))}
        </div>

        {/* Hero Slider Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-20 w-full grid grid-cols-1">
          
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`col-start-1 row-start-1 max-w-2xl space-y-6 transition-all duration-1000 ease-in-out ${
                currentSlide === index
                  ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
                  : 'opacity-0 translate-y-3 pointer-events-none scale-98'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#C68E65] uppercase tracking-[0.25em] bg-[#1C1C1D]/80 border border-neutral-800 py-1.5 px-3.5 rounded-full backdrop-blur-md select-none shadow-xs">
                <Sparkles size={11} className="text-[#C68E65] animate-pulse" />
                {slide.badge}
              </span>
              
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {slide.title.split(',')[0]}<br className="hidden sm:inline" />
                <span className="italic font-light text-[#C68E65]">
                  {slide.title.split(',')[1] || ''}
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans">
                {slide.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={slide.action}
                  className="bg-[#C68E65] hover:bg-white hover:text-neutral-900 text-white text-[11px] font-mono tracking-widest font-bold py-4 px-8 rounded-xl uppercase transition-colors flex items-center justify-center gap-2 shadow-md shrink-0"
                >
                  {slide.buttonText}
                  <ArrowRight size={13} strokeWidth={2.5} />
                </button>

                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-transparent border border-neutral-400 hover:border-white text-white text-[11px] font-mono tracking-widest font-bold py-4 px-8 rounded-xl uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  Read Workshop Journey
                </button>
              </div>
            </div>
          ))}

        </div>

        {/* Indicators dot bar */}
        <div className="absolute bottom-5 inset-x-0 z-20 flex justify-center gap-2">
          <button
            onClick={() => setCurrentSlide(0)}
            className={`w-10 h-1 text-xs rounded transition-all ${currentSlide === 0 ? 'bg-[#C68E65]' : 'bg-neutral-600'}`}
            aria-label="Hero Slide 1"
          />
          <button
            onClick={() => setCurrentSlide(1)}
            className={`w-10 h-1 text-xs rounded transition-all ${currentSlide === 1 ? 'bg-[#C68E65]' : 'bg-neutral-600'}`}
            aria-label="Hero Slide 2"
          />
        </div>
      </div>
      {/* SECTION 2: SHOP BY COLLECTION BENTO GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="collections-grid">
        <div className="text-center max-w-lg mx-auto space-y-2">
          <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
            Just Simple Wears Curations
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-955 tracking-tight">
            Just Simple Wears Premium Footwear
          </h2>
          <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
            Each pair of our handcrafted genuine platform slippers, male slides, sandals, and flat slippers is meticulously constructed in our Lagos workshop for unrivaled comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Block 1: Footwear Boutique (Slides & Sandals) */}
          <div className="md:col-span-8 bg-[#F9F7F3] rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group min-h-[320px]">
            <div className="space-y-3 max-w-full sm:max-w-[50%] md:max-w-[55%] relative z-10">
              <span className="text-[9px] font-mono tracking-widest text-[#C68E65] uppercase font-bold block">
                FOOTWEAR EXCELLENCE: GENUINE LEATHER
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 leading-snug">
                Handmade Platform Slippers, Sandals & Slide Collections
              </h3>
              <p className="text-xs text-neutral-800 font-normal leading-relaxed">
                100% genuine full-grain leather, double-seam whipstitches, and soft anatomical cork beds engineered to keep your strides supported and completely comfortable.
              </p>
              <button
                onClick={() => {
                  setActiveTab('shop');
                  setSelectedCategory('all');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-900 hover:text-[#C68E65] transition-colors pt-2 uppercase tracking-wider"
              >
                Browse Slippers & Sandals <ChevronRight size={14} />
              </button>
            </div>

            {/* Float Product overlay image */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 md:w-5/12 hidden sm:block">
              <img
                src="/src/assets/images/hero_footwear_1779460100429.png"
                alt="Espresso platform slippers"
                className="w-full h-full object-cover select-none group-hover:scale-105 duration-500 saturate-[0.85] origin-bottom-right"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bento Block 2: Clothing & Sneakers Coming Soon Banner */}
          <div className="md:col-span-4 bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group min-h-[320px]">
            <div className="absolute inset-0 bg-neutral-950/60 z-10" />
            
            <div className="space-y-3 relative z-20">
              <span className="text-[9px] font-mono tracking-widest text-amber-400 uppercase font-bold block flex items-center gap-1">
                <Sparkles size={10} className="text-amber-400 animate-pulse" /> NEW LAB PROTOTYPES
              </span>
              <h3 className="font-serif text-xl font-bold text-white leading-snug">
                Fresh Sneakers & Resort Set Drops
              </h3>
              <p className="text-xs text-neutral-300">
                We are currently prototyping handcrafted minimalist low-top sneakers and luxurious flax linen resort ensembles. Preview the upcoming collection and reserve your early access placement.
              </p>
              <button
                onClick={() => setActiveTab('coming-soon')}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-300 hover:text-white transition-colors pt-1 uppercase tracking-wider"
              >
                View Coming Soon <ChevronRight size={14} />
              </button>
            </div>

            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=420&auto=format&fit=crop"
                alt="Sneakers and garments backdrop"
                className="w-full h-full object-cover select-none group-hover:scale-103 duration-700 opacity-40 grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Bento Block 3: Monogram Digital Design Workshop */}
          <div className="md:col-span-4 bg-[#F2F3ED] rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative group min-h-[300px]">
            <div className="space-y-3 relative z-10">
              <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase font-bold block">
                PERSONALIZED LUXURY: DESIGN BY YOURSELF
              </span>
              <h3 className="font-serif text-xl font-bold text-neutral-955 leading-snug">
                Bespoke Stamp Custom Studio
              </h3>
              <p className="text-xs text-neutral-500">
                Don’t settle for generic slides. Stamp up to three personalized initials in gold, silver, or classic blind debossing directly onto the suede heel lining.
              </p>
              <button
                onClick={() => setActiveTab('builder')}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-900 hover:text-[#C68E65] transition-colors pt-2 uppercase tracking-wider animate-pulse"
              >
                Go to Build Desk <ChevronRight size={14} />
              </button>
            </div>

            {/* Customizer indicators icon background */}
            <div className="absolute right-4 bottom-4 text-neutral-800 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sliders size={180} strokeWidth={1} />
            </div>
          </div>

          {/* Bento Block 4: Guaranteed Comfort Assurance */}
          <div className="md:col-span-8 bg-[#FDFBF7] border border-neutral-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between gap-6 min-h-[300px]">
            <div className="space-y-4 max-w-sm">
              <span className="text-[9px] font-mono tracking-widest text-[#C68E65] uppercase font-bold block">
                QUALITY STANDARDS
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                Honest Materials, Zero Conveyor Belts
              </h3>
              
              <div className="space-y-3.5 text-xs text-neutral-600">
                <div className="flex gap-2.5 items-start">
                  <span className="bg-[#C68E65]/10 text-[#C68E65] p-1 rounded font-bold text-[10px] font-mono shrink-0">100%</span>
                  <p><strong>Pure Calfskin Suede & Nappa:</strong> We never employ cheap synthetic PVC bindings. Our straps are lined with soft moisture-wicking calf skins.</p>
                </div>
                <div className="flex gap-2.5 items-start">
                  <span className="bg-[#C68E65]/10 text-[#C68E65] p-1 rounded font-bold text-[10px] font-mono shrink-0">4.9★</span>
                  <p><strong>Cushioned Ergonomics:</strong> Premium memory foam underlays make our slides incredibly supportive for city walking.</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 aspect-square md:aspect-auto rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-150 relative">
              <img
                src="/src/assets/images/women_fashion_slides_1779460133875.png"
                alt="Finely stitched double band slides sandal"
                className="w-full h-full object-cover scale-102"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-3 left-3 bg-[#1C1C1D]/90 text-white font-mono text-[9px] tracking-wider py-1 px-2.5 rounded uppercase">
                Artisan bench Lagos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: THE ANATOMY OF HANDCRAFTED COZY FOOTWEAR */}
      <div className="bg-[#FAF9F6] border-y border-neutral-100 py-16" id="footwear-anatomy-showcase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
                Artisanal Building Process
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Anatomy of Handcrafted Footwear
              </h2>
              <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
                Explore the premium materials, structured layers, and traditional techniques behind the ready-made and bespoke footwear we construct in Lagos.
              </p>
            </div>

            {/* Selection buttons */}
            <div className="flex flex-wrap gap-2 text-xs font-mono text-neutral-500" id="anatomy-controls">
              {[
                { label: '1. Hand-Cut Straps', val: 'strap' as const },
                { label: '2. Support Corkbed', val: 'footbed' as const },
                { label: '3. Hot Press Monogram', val: 'monogram' as const },
                { label: '4. Crepe Rubber Outsole', val: 'outsole' as const },
              ].map((style) => (
                <button
                  key={style.val}
                  onClick={() => setActiveAnatomyZone(style.val)}
                  className={`px-4 py-2 rounded-full border transition-all ${
                    activeAnatomyZone === style.val
                      ? 'bg-neutral-900 border-neutral-900 text-white font-bold'
                      : 'bg-white hover:bg-neutral-50 border-neutral-200 hover:text-neutral-900'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Anatomy Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white border border-neutral-150/60 rounded-3xl p-6 sm:p-10 shadow-xs">
            
            {/* Visual anatomy image representation */}
            <div className="md:col-span-4 relative aspect-square md:aspect-4/5 rounded-2xl overflow-hidden bg-neutral-100 group shadow-md border border-neutral-100">
              <img
                src={footwearAnatomy[activeAnatomyZone].image}
                alt={footwearAnatomy[activeAnatomyZone].title}
                className="w-full h-full object-cover duration-700 select-none group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div 
                className="absolute top-4 left-4 font-mono text-[9px] text-white py-1.5 px-3 rounded-full uppercase tracking-wider bg-neutral-900/85 backdrop-blur-md"
              >
                {activeAnatomyZone.toUpperCase()} COMPONENT
              </div>
            </div>

            {/* Component Details Segment */}
            <div className="md:col-span-8 space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#C68E65] uppercase font-bold block flex items-center gap-1.5">
                  <Sparkles size={11} /> Artisan Workbench Standards
                </span>
                <h3 className="font-serif text-2xl font-bold text-neutral-900 tracking-tight leading-snug">
                  {footwearAnatomy[activeAnatomyZone].title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                  {footwearAnatomy[activeAnatomyZone].description}
                </p>
              </div>

              {/* Specs & Technique highlights */}
              <div className="bg-[#FAF9F6] border border-neutral-150-100/50 rounded-2xl p-5 space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pb-2 border-b border-neutral-200/50">
                  <span className="sm:col-span-3 text-[10px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <Scissors size={13} className="text-neutral-500" /> PREMIUM MATERIALS
                  </span>
                  <span className="sm:col-span-9 font-medium text-neutral-800 font-sans">
                    {footwearAnatomy[activeAnatomyZone].materials}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-3 text-[10px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <Sliders size={13} className="text-[#C68E65]" /> CRAFT TECHNIQUE
                  </span>
                  <span className="sm:col-span-9 font-bold text-neutral-900 font-sans">
                    {footwearAnatomy[activeAnatomyZone].technique}
                  </span>
                </div>
              </div>

              {/* Call to action section */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  onClick={() => {
                    setActiveTab('builder');
                  }}
                  className="bg-neutral-900 hover:bg-[#C68E65] text-white text-[10.5px] font-mono tracking-wider font-bold py-3.5 px-6 rounded-xl uppercase transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Configure Custom Monogram Pair <Sparkles size={12} className="text-[#E6DEC9]" />
                </button>

                <button
                  onClick={() => {
                    setActiveTab('shop');
                    const target = document.getElementById('shop-catalog-anchor');
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="bg-transparent border border-neutral-250 hover:border-neutral-900 text-neutral-800 hover:bg-neutral-50 text-[10.5px] font-mono tracking-wider font-bold py-3.5 px-6 rounded-xl uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  Shop Ready-Made Catalog <ArrowRight size={13} />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* SECTION 4: THE SHOPPING EDITORIAL SNEAK-PEEK BESTSELLERS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="featured-home-stock">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 pb-4 border-b border-neutral-100">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
              INSTANT POPULAR CHOICE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-910 leading-none">
              Featured Best Sellers
            </h2>
          </div>

          <button
            onClick={() => {
              setActiveTab('shop');
              setSelectedCategory('all');
            }}
            className="text-xs font-mono font-bold uppercase tracking-wider text-[#C68E65] hover:text-neutral-900 py-1 border-b-2 border-[#C68E65] transition-colors"
          >
            Explore Catalog Boutique
          </button>
        </div>

        {/* Horizontal scroll or grid of best footwear */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product) => {
            const displayPrice = new Intl.NumberFormat('en-NG', {
              style: 'currency',
              currency: 'NGN',
              minimumFractionDigits: 0,
            }).format(product.price).replace('NGN', '₦');

            return (
              <div 
                key={product.id} 
                className="bg-[#FAF9F6]/50 rounded-2xl p-4 border border-neutral-100/80 hover:border-neutral-200 transition-all duration-300 group flex flex-col justify-between space-y-4"
              >
                
                {/* Images Container */}
                <div 
                  onClick={() => onOpenProductDetails(product)}
                  className="cursor-pointer relative overflow-hidden aspect-square rounded-xl bg-[#FAF9F6] border border-neutral-100"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover select-none group-hover:scale-103 duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category overlay tags */}
                  <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[8.5px] font-mono uppercase tracking-wider text-neutral-800 rounded-md border border-neutral-100 font-bold">
                    {product.category}
                  </span>

                  {product.badge && (
                    <span className="absolute top-3 right-3 bg-neutral-950 text-white px-2.5 py-1 text-[8.5px] font-mono uppercase tracking-wider rounded-md font-bold">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 
                      onClick={() => onOpenProductDetails(product)}
                      className="cursor-pointer font-serif font-extrabold text-sm text-neutral-900 hover:text-[#C68E65] transition-colors leading-tight"
                    >
                      {product.name}
                    </h3>
                    <span className="font-mono text-xs font-bold text-neutral-900">{displayPrice}</span>
                  </div>

                  <p className="text-[11.5px] text-neutral-500 leading-relaxed font-sans line-clamp-2">
                    {product.description}
                  </p>

                  <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span>{product.gender} Wear</span>
                    <button
                      onClick={() => onOpenProductDetails(product)}
                      className="text-[#C68E65] font-bold group-hover:text-neutral-900 transition-colors uppercase hover:underline"
                    >
                      Quick Configure
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* SECTION 5: THE HERITAGE JOURNAL (BLOG ARTICLES BLOCK) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="journal-stories-section">
        
        <div className="text-center max-w-lg mx-auto space-y-2">
          <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.2em] font-bold block">
            Craftsmanship Reports
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#111] tracking-tight">
            The Journal of Simple Craft
          </h2>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
            Delve inside styling methodologies, leather treatment cycles, and stories from real artisans at our Lagos studio cutting deck.
          </p>
        </div>

        {/* Grid blog list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white border border-neutral-150-100 rounded-3xl overflow-hidden p-5 flex flex-col justify-between space-y-5 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                {/* Visual Thumbnail */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover saturate-[0.9] hover:saturate-100 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Categories date and metadata tags */}
                <div className="flex items-center gap-3 text-[10px] font-mono text-[#C68E65] font-bold">
                  <span className="bg-[#C68E65]/10 py-0.5 px-2 rounded uppercase">{post.category}</span>
                  <span className="text-neutral-400 inline-flex items-center gap-1">
                    <Calendar size={11} /> {post.date}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-base font-extrabold text-neutral-900 line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read button caller */}
              <div className="pt-4 border-t border-neutral-200/50 flex justify-between items-center text-[11px] font-mono">
                <span className="text-neutral-400 font-medium">By {post.author.split(' ')[0]}</span>
                <button
                  onClick={() => setSelectedArticle(post)}
                  className="font-bold uppercase tracking-wider text-neutral-900 hover:text-[#C68E65] inline-flex items-center gap-1 transition-all"
                >
                  Read Article <ChevronRight size={13} />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* SECTION 6: CLIENT FEEDBACK SHOWCASE & STORY GUESTBOOK PANEL */}
      <div className="bg-[#1C1C1D] text-white py-16 rounded-3xl overflow-hidden max-w-7xl mx-auto px-6 sm:px-10 space-y-12 relative" id="customer-guestbook">
        
        {/* Subtle background luxury logo signature watermarks */}
        <div className="absolute right-0 bottom-0 opacity-[0.03] select-none pointer-events-none tracking-tighter text-[160px] font-serif leading-none">
          CRAFT
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
          
          {/* Left Column: Guestbook Testimonials Scroll list */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-[#C68E65] uppercase tracking-[0.25em] font-bold block">
                What They Are Saying
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Customer Testimonials
              </h2>
              <p className="text-xs text-neutral-400 max-w-sm">
                Authentic ratings and reviews shared by our verified footwear owners across Nigeria.
              </p>
            </div>

            {/* Testimonials container list */}
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin' }}>
              {reviewsList.map((rev, idx) => (
                <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex gap-0.5 text-amber-450 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} fill={i < rev.rating ? 'currentColor' : 'none'} stroke={i < rev.rating ? 'none' : 'currentColor'} />
                      ))}
                    </div>
                    <span className="font-mono text-[9px] text-[#C68E65] bg-neutral-850 px-2.5 py-0.5 rounded border border-neutral-800 font-bold uppercase tracking-wider">
                      {rev.item}
                    </span>
                  </div>

                  <p className="text-xs italic text-neutral-350 leading-relaxed font-sans">
                    "{rev.text}"
                  </p>

                  <div className="pt-2 border-t border-neutral-850 flex justify-between items-center text-[10px] font-mono text-neutral-450">
                    <div>
                      <span className="font-bold text-neutral-200 block">{rev.name}</span>
                      <span className="text-neutral-500 block">{rev.location}</span>
                    </div>
                    <span className="text-[9px] text-neutral-500">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Guestbook post-form */}
          <div className="lg:col-span-6 bg-[#FAF9F6] text-neutral-900 rounded-2xl p-6 border border-neutral-100 space-y-4">
            <div className="space-y-1">
              <span className="text-[9.5px] font-mono text-[#C68E65] uppercase tracking-widest font-bold block">
                Share Your Experience
              </span>
              <h3 className="font-serif text-lg font-extrabold text-neutral-955 tracking-tight">
                Submit Your Product Review
              </h3>
              <p className="text-[11px] text-neutral-500 leading-relaxed font-sans">
                We would love to hear about your shoe fit, the comfort of our premium leathers, or your delivery experience with our standard couriers.
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-neutral-500 block mb-1 font-bold">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={userReview.name}
                    onChange={(e) => setUserReview({ ...userReview, name: e.target.value })}
                    placeholder="E.g. Tosin Coker"
                    className="w-full px-3 py-2 bg-white border border-neutral-200 focus:border-neutral-900 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-500 block mb-1 font-bold">CITY / STATE</label>
                  <input
                    type="text"
                    value={userReview.location}
                    onChange={(e) => setUserReview({ ...userReview, location: e.target.value })}
                    placeholder="E.g. Victoria Island, Lagos"
                    className="w-full px-3 py-2 bg-white border border-neutral-200 focus:border-neutral-900 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono text-neutral-500 block mb-1 font-bold">PRODUCT CATEGORY</label>
                  <select
                    value={userReview.item}
                    onChange={(e) => setUserReview({ ...userReview, item: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-neutral-200 focus:border-neutral-900 rounded-lg text-xs"
                  >
                    <option value="Double-Strap Slide">Double-Strap Slide</option>
                    <option value="Custom Monogram Slipper">Custom Monogram Slipper</option>
                    <option value="Coffee Brown Loafers">Coffee Brown Loafers</option>
                    <option value="Chic Leather Sandals">Chic Leather Sandals</option>
                    <option value="Linen Oversized Apparel">Linen Oversized Apparel</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-500 block mb-1 font-bold">STAR SCORE</label>
                  <select
                    value={userReview.rating}
                    onChange={(e) => setUserReview({ ...userReview, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-white border border-neutral-200 focus:border-neutral-900 rounded-lg text-xs"
                  >
                    <option value="5">5 Stars Perfect Comfort</option>
                    <option value="4">4 Stars Highly Recommend</option>
                    <option value="3">3 Stars Standard Fitting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-neutral-500 block mb-1 font-bold">YOUR STORY FEEDBACK</label>
                <textarea
                  required
                  rows={3}
                  value={userReview.text}
                  onChange={(e) => setUserReview({ ...userReview, text: e.target.value })}
                  placeholder="Describe your fit, calf leather textures, or courier delivery speed here..."
                  className="w-full px-3 py-2 bg-white border border-neutral-200 focus:border-neutral-900 rounded-lg text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-neutral-900 text-white w-full py-2.5 rounded-lg text-center font-mono font-bold tracking-widest hover:bg-[#C68E65] transition-colors uppercase text-[10px] flex items-center justify-center gap-1.5"
                id="submit-review-btn"
              >
                Submit Review Profile <Check size={13} />
              </button>

              {reviewSubmitted && (
                <div className="p-2.5 bg-green-50 border border-green-200 text-green-800 rounded-lg text-[10px] font-mono text-center animate-pulse">
                  ✓ Success! Your review is hot-posted above in realtime.
                </div>
              )}
            </form>
          </div>

        </div>

      </div>

      {/* FOOTER METADATA SNEAK-PEEK PROMO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-neutral-100 flex flex-col sm:flex-row justify-between items-center text-neutral-400 font-mono text-[10px] tracking-wide gap-3 uppercase">
        <span className="flex items-center gap-1.5 font-bold"><Quote size={12} className="text-[#C68E65]" /> DELIVERED TO ALL 36 STATES ACROSS NIGERIA VIA DHL / GIG LOGISTICS</span>
        <span>CRAFTING BENCH CYCLE TIME: 3-5 URBAN BUSINESS DAYS</span>
      </div>

      {/* BLOG DOCK / SLIDE OVER ARTICLE READER MODAL */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          id="blog-modal-mask"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="bg-white max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-8 space-y-6 text-neutral-905 relative shadow-2xl border border-neutral-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header info */}
            <div className="space-y-2 border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-3 text-[10px] font-mono text-[#C68E65] font-bold">
                <span className="bg-[#C68E65]/10 py-0.5 px-2.5 rounded uppercase">{selectedArticle.category}</span>
                <span className="text-neutral-400">{selectedArticle.date}</span>
                <span className="text-neutral-450">&bull; {selectedArticle.readTime}</span>
              </div>
              
              <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight leading-snug">
                {selectedArticle.title}
              </h2>

              <p className="text-xs text-neutral-400 font-mono">
                WRITTEN EDITORIAL BY: {selectedArticle.author}
              </p>
            </div>

            {/* Poster high-res image */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Main paragraph stories */}
            <div className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
              {selectedArticle.content}
            </div>

            {/* Close buttons */}
            <div className="pt-4 border-t border-neutral-100 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="bg-neutral-900 text-white font-mono text-[10px] font-bold py-2.5 px-6 rounded-lg uppercase tracking-wider hover:bg-[#C68E65] transition-colors"
                id="close-blog-modal-btn"
              >
                Close Simple Reader
              </button>
            </div>

            {/* Float dismiss circular buttons */}
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
