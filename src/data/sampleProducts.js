/**
 * AuraTech Store - Sample Products (local fallback)
 *
 * Used as demo data if Firestore isn't configured yet. Replace with live
 * Firestore data once you've added your Firebase keys in src/config/firebaseConfig.js.
 */

export const SAMPLE_PRODUCTS = [
  {
    id: 'sample-1',
    name: 'NovaPhone X1',
    category: 'Smartphones',
    price: 799,
    description:
      'Latest flagship smartphone with royal-blue finish, 6.7" AMOLED display and a pro camera system.',
    specifications: {
      display: '6.7" AMOLED',
      storage: '256 GB',
      camera: '50 MP + 12 MP',
      battery: '4500 mAh',
    },
    stock: 42,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
  },
  {
    id: 'sample-2',
    name: 'AuraBook Pro 14',
    category: 'Laptops',
    price: 1299,
    description:
      'Thin and light laptop with M3 chip, stunning Retina display and all-day battery life.',
    specifications: {
      chip: 'Apple M3',
      memory: '16 GB',
      storage: '512 GB SSD',
      display: '14.2" Liquid Retina',
    },
    stock: 18,
    rating: 4.9,
    image:
      'assests/images/sonic buds.jpg',
  },
  {
    id: 'sample-3',
    name: 'SonicBuds Air',
    category: 'Audio',
    price: 149,
    description:
      'Wireless earbuds with active noise cancellation and mint accent details.',
    specifications: {
      type: 'In-ear',
      connectivity: 'Bluetooth 5.3',
      battery: '6 hrs (30 hrs with case)',
      noiseCancellation: 'Active',
    },
    stock: 110,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12255a38e?w=600&q=80',
  },
  {
    id: 'sample-4',
    name: 'TechPouch Deluxe',
    category: 'Accessories',
    price: 39,
    description:
      'Organiser pouch for cables, chargers and small gadgets. Soft pastel lining.',
    specifications: {
      material: 'Recycled nylon',
      compartments: '4',
      size: '24 x 16 x 5 cm',
      colors: 'Pastel mint / Royal blue',
    },
    stock: 200,
    rating: 4.5,
    image:
      'assets/images/tech pouch.jpg',
  },
  {
    id: 'sample-5',
    name: 'UltraWatch S9',
    category: 'Smartphones',
    price: 349,
    description: 'Smartwatch with always-on Retina display and advanced health sensors.',
    specifications: {
      display: '1.9" Always-On',
      connectivity: 'GPS + Cellular',
      battery: '18 hrs',
      waterResistance: '50 m',
    },
    stock: 55,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
  },
  {
    id: 'sample-6',
    name: 'AuraDesk Mat',
    category: 'Accessories',
    price: 29,
    description: 'Large desk mat with non-slip base for a tidy workspace.',
    specifications: {
      material: 'Recycled felt',
      size: '90 x 40 cm',
      edge: 'Stitched',
      colors: 'Pastel mint / Slate',
    },
    stock: 90,
    rating: 4.4,
    image:
      'assests/images/desk mat.jpg',
  },
];

export const CATEGORIES = ['All', 'Smartphones', 'Laptops', 'Audio', 'Accessories'];