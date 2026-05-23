import { Product, Review, Order } from './types';

// Let's use the actual file paths from image generation or premium curated Unsplash images
export const products: Product[] = [
  {
    id: 'p1',
    name: 'Espresso Platform Slipper',
    price: 48500,
    originalPrice: 55000,
    category: 'platform-slippers',
    gender: 'Men',
    description: 'A robust and elegant platform slipper styled with double-stitched espresso pull-up leather, premium cork arch support, and a supportive crepe outsole. Made for elevated luxury and effortless daily steps.',
    images: [
      '/src/assets/images/hero_footwear_1779460100429.png',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Full-Grain Calf Leather', 'Comfort Latex Cushioning', 'Natural Crepe Rubber'],
    features: [
      '100% Genuine Handpicked Calf Leather',
      'Padded Ortholite footbed with microfibre socking',
      'Breathable, moisture-wicking leather lining',
      'Flexible, highly-durable vulcanized sole stitch'
    ],
    badge: 'Best Seller',
    isBestseller: true
  },
  {
    id: 'p2',
    name: 'Chic Comfort Leather Slides',
    price: 32000,
    category: 'slides',
    gender: 'Women',
    description: 'Bespoke minimal aesthetic slides featuring extra-soft padded cross-straps on an ergonomic silhouette. Expertly tailored to match casual linen, denim, or elegant resort-wear garments perfectly.',
    images: [
      '/src/assets/images/women_fashion_slides_1779460133875.png',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Vachetta Premium Nappa Leather', 'Ergonomic Cork-Blend Midbed', 'Slip-Resistant Micro-Ridge Sole'],
    features: [
      'Padded leather straps with soft microfiber underlay',
      'Anatomically contoured footbeds providing arches support',
      'Ultra light design'
    ],
    badge: 'Popular',
    isBestseller: true
  },
  {
    id: 'p3',
    name: 'Sky Blue Jean Flat Slippers',
    price: 24500,
    category: 'flat-slippers',
    gender: 'Unisex',
    description: 'Minimalist casual slippers crafted from robust washed blue denim with frayed distressed edge detailing. Styled with an ultra-cozy suede-textured footbed that contours perfectly to your feet over time.',
    images: [
      'https://images.unsplash.com/photo-1621259182978-f09e5e2ab090?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605733513597-a8f8d410f286?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Ocean Blue Denim', hex: '#7BA4C4' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Pre-shunk raw denim cotton face', 'Soft natural suede sole lining', 'Durable EVA cushioning'],
    features: [
      'Premium raw denim cotton that develops custom grain highlights',
      'Double whipstitch seam edges preventing excessive fraying',
      'Extremely featherlight comfort layout'
    ],
    isBestseller: true
  },
  {
    id: 'p4',
    name: 'Suede Buckle Platform Sandal',
    price: 36000,
    originalPrice: 42000,
    category: 'sandals',
    gender: 'Unisex',
    description: 'An ultra-premium backstrap sandal handcrafted from breathable plush suede. Fuses sandals aeration and ergonomic platform aesthetics into a premium walking experience.',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Taupe Gray Suede', hex: '#B38B6D' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Premium Italian Calf Suede', 'Antique Brass adjustments buckles', 'Light weight flexible synthetic sole'],
    features: [
      'Fully adjustable premium suede backstrap',
      'Genuine hand-burnished edges',
      'Sweat-repelling inner suede layer holds shape perfectly'
    ],
    badge: 'Limited Edit',
    isBestseller: false
  },
  {
    id: 'p5',
    name: 'Black & Brown Interweave Slide',
    price: 29500,
    category: 'slides',
    gender: 'Men',
    description: 'A timeless summer or home slide handcrafted with beautiful criss-cross interwoven dark leather straps. Built for the modern Nigerian gentleman who values simple, durable, and sophisticated comfort wears.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Split Dark Cacao / Noir', hex: '#2A1F19' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Premium Full-Grain Cowhide Leather', 'High-density microcellular foam bed', 'Traction-grip pattern rubber outersole'],
    features: [
      'Individually braided criss-cross wide bands',
      'Water-resistant sealed leather surface',
      'Subtle heel raise for alignment and comfort'
    ],
    isBestseller: false
  },
  {
    id: 'p6',
    name: 'Artisanal Double-Strap Slide',
    price: 31000,
    category: 'flat-slippers',
    gender: 'Women',
    description: 'Chic dual-buckle handcrafted slide featuring rich croco-embossed leather texture and polished brass hardware. Infuses robust luxury detailing into a simplistic daily-wear silhouette.',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop'
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    colors: [
      { name: 'Sunset Terracotta', hex: '#A0522D' },
      { name: 'Nude Camel', hex: '#D2B48C' },
      { name: 'Tan Gold', hex: '#C68E65' },
      { name: 'Ivory Cream', hex: '#FAF9F6' },
      { name: 'Classic Black', hex: '#1C1C1C' },
      { name: 'Coffee Brown', hex: '#3E2723' },
      { name: 'Burgundy Red', hex: '#6B1724' },
      { name: 'Navy Blue', hex: '#1B2E3C' }
    ],
    materials: ['Croc-embossed premium leather', 'Soft corkwood lining', 'Skid-Proof solid rubber outlayers'],
    features: [
      'Two fully functional shiny adjustable buckle options',
      'Glossy edge seals preventing peeling or damage in humid weather',
      'Cushioned foot-bed designed for daily errands'
    ],
    badge: 'New Season',
    isBestseller: false
  }
];

export const states = [
  { name: 'Lagos', fee: 2500, tag: 'Within Lagos (1-2 Days)' },
  { name: 'FCT Abuja', fee: 4500, tag: 'Interstate Express (3-4 Days)' },
  { name: 'Rivers (Port Harcourt)', fee: 4500, tag: 'Interstate Express (3-4 Days)' },
  { name: 'Oyo (Ibadan)', fee: 3500, tag: 'Western Zone (2-3 Days)' },
  { name: 'Ogun (Abeokuta)', fee: 3000, tag: 'Western Zone (2-3 Days)' },
  { name: 'Edo (Benin)', fee: 4000, tag: 'Interstate Express (3-4 Days)' },
  { name: 'Enugu', fee: 4500, tag: 'Interstate Express (3-4 Days)' },
  { name: 'Kano', fee: 5000, tag: 'Northern Zone (4-5 Days)' },
  { name: 'Delta (Asaba / Warri)', fee: 4000, tag: 'Southern Zone (3-4 Days)' },
  { name: 'Other Nigerian States', fee: 5500, tag: 'Standard Logistics (4-6 Days)' }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    author: 'Tunde Alabi',
    rating: 5,
    date: '2026-04-18',
    text: 'Extremely high quality. I customized a leather slide with my initials "T.A" in Gold foil. The engraving is solid and the slides are super comfortable. Just Simple Wears exceeded my expectations!',
    location: 'Lagos Island, Nigeria',
    productName: 'Custom Monogram Slide'
  },
  {
    id: 'r2',
    author: 'Amara Nwachukwu',
    rating: 5,
    date: '2026-05-02',
    text: 'I ordered the Chic comfort leather slides, and they are so soft! Walking in them feels like floating. Delivery was quick to Abuja too.',
    location: 'FCT Abuja, Nigeria',
    productName: 'Chic Comfort Leather Slides'
  },
  {
    id: 'r3',
    author: 'Olamide Coker',
    rating: 4.8,
    date: '2026-05-15',
    text: 'The best local slippers brand. Replaces international footwear easily. Perfectly tailored, the stitching is absolutely clean!',
    location: 'Ikeja, Lagos',
    productName: 'Espresso Platform Slipper'
  }
];

export const initialOrders: Order[] = [
  {
    id: 'JSW-9021',
    createdAt: '2026-05-19T10:30:00Z',
    customerName: 'Chidi Benson',
    email: 'chidi.b@gmail.com',
    phone: '08123456789',
    address: 'Flat 3, Pine Manor, Lekki Phase 1',
    state: 'Lagos',
    items: [
      {
        id: 'p1-c1',
        product: products[0],
        quantity: 1,
        selectedColor: 'Coffee Brown',
        selectedSize: 43
      }
    ],
    total: 51000, // product 48500 + 2500 shipping
    status: 'with_courier'
  },
  {
    id: 'JSW-8472',
    createdAt: '2026-05-21T08:15:00Z',
    customerName: 'Kemi Oshodi',
    email: 'kemi.o@yahoo.com',
    phone: '09087654321',
    address: 'House 14, 21st Road, Gwarinpa',
    state: 'FCT Abuja',
    items: [
      {
        id: 'custom-s1',
        customDesign: {
          id: 'custom-s1',
          style: 'single-strap',
          material: 'suede',
          strapColor: 'Tan Suede',
          strapColorHex: '#C5A080',
          insoleColor: 'Off-White Accent',
          insoleColorHex: '#F6F5F2',
          soleColor: 'Beige Raw',
          soleColorHex: '#E1D9D1',
          monogramText: 'K.O',
          monogramStyle: 'gold',
          size: 38,
          price: 36000
        },
        quantity: 1,
        selectedSize: 38
      }
    ],
    total: 40500, // custom slides 36000 + 4500 shipping
    status: 'handcrafting'
  }
];
