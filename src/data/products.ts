export interface ProductOption {
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'mamra' | 'millets' | 'khakra' | 'snacks';
  options: ProductOption[];
  image: string;
  isBestseller?: boolean;
  isFavourite?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'classic-diet-mamra',
    name: 'Classic Diet Mamra',
    description: 'Crisp, salt-free puffed rice roasted to perfection. The ultimate guilt-free base for healthy bhel or a simple snack.',
    category: 'mamra',
    options: [
      { weight: '250g', price: 80 },
      { weight: '500g', price: 150 },
      { weight: '1kg', price: 280 }
    ],
    image: '/images/classic_mamra.png',
    isBestseller: true,
    isFavourite: false
  },
  {
    id: 'spiced-garlic-mamra',
    name: 'Spiced Garlic Mamra',
    description: 'Crispy puffed rice infused with roasted garlic, turmeric, and a signature blend of hand-ground Indian spices.',
    category: 'mamra',
    options: [
      { weight: '250g', price: 95 },
      { weight: '500g', price: 180 },
      { weight: '1kg', price: 340 }
    ],
    image: '/images/spiced_mamra.png',
    isBestseller: false,
    isFavourite: true
  },
  {
    id: 'bajra-flakes',
    name: 'Organic Pearl Millet (Bajra) Flakes',
    description: '100% organic pearl millet flakes. High in iron and fiber. Perfect as a hot breakfast porridge or roasted savory poha.',
    category: 'millets',
    options: [
      { weight: '500g', price: 120 },
      { weight: '1kg', price: 220 }
    ],
    image: '/images/bajra_flakes.png',
    isBestseller: true,
    isFavourite: false
  },
  {
    id: 'ragi-flour',
    name: 'Premium Finger Millet (Ragi) Flour',
    description: 'Nutrient-dense, gluten-free stone-ground ragi flour. Rich in calcium and excellent for making soft rotis, bhakri, or porridge.',
    category: 'millets',
    options: [
      { weight: '500g', price: 110 },
      { weight: '1kg', price: 200 }
    ],
    image: '/images/bajra_flakes.png', // Reused millet visual
    isBestseller: false,
    isFavourite: false
  },
  {
    id: 'methi-khakra',
    name: 'Methi Khakra (Whole Wheat)',
    description: 'Traditional, hand-pressed crispy thin flatbread infused with fresh fenugreek leaves (methi) and pure spices.',
    category: 'khakra',
    options: [
      { weight: '250g (Pack of 5)', price: 90 },
      { weight: '500g (Pack of 10)', price: 170 }
    ],
    image: '/images/methi_khakra.png',
    isBestseller: true,
    isFavourite: true
  },
  {
    id: 'masala-khakra',
    name: 'Spiced Masala Khakra',
    description: 'Super-crispy whole wheat flatbread flavored with red chili, turmeric, ajwain, and cumin. Perfect tea-time companion.',
    category: 'khakra',
    options: [
      { weight: '250g (Pack of 5)', price: 95 },
      { weight: '500g (Pack of 10)', price: 180 }
    ],
    image: '/images/methi_khakra.png', // Reused khakra visual
    isBestseller: false,
    isFavourite: false
  },
  {
    id: 'multigrain-mix',
    name: 'Roasted Multi-Grain Mix',
    description: 'A crunchy, high-protein blend of roasted millets, seeds, oats, and protein-rich pulses. Lightly salted.',
    category: 'snacks',
    options: [
      { weight: '200g', price: 140 },
      { weight: '400g', price: 260 }
    ],
    image: '/images/multigrain_mix.png',
    isBestseller: false,
    isFavourite: true
  },
  {
    id: 'beetroot-chips',
    name: 'Baked Beetroot Chips',
    description: 'Crisp and colorful beetroot slices baked to perfection and seasoned with a touch of sea salt and pepper.',
    category: 'snacks',
    options: [
      { weight: '100g', price: 120 },
      { weight: '250g', price: 280 }
    ],
    image: '/images/multigrain_mix.png', // Reused snack visual
    isBestseller: false,
    isFavourite: false
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Products' },
  { id: 'mamra', name: 'Mamra' },
  { id: 'millets', name: 'Millets' },
  { id: 'khakra', name: 'Khakra' },
  { id: 'snacks', name: 'Snacks' }
];
