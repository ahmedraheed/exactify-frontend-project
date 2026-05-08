export type Product = {
  id: number;
  name: string;
  price: string;
  category: string;
  label: string;
  description: string;
  image: string;
  accent: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Sweet & Sour Candy Kit',
    price: '$9.99',
    category: 'Kids',
    label: 'New',
    description: 'Colorful chewy candy with sour and sweet layers, perfect for gifting.',
    image: '/images/product-1.svg',
    accent: 'from-sky-500 to-indigo-500',
  },
  {
    id: 2,
    name: 'Glitter Splash Foam',
    price: '$12.49',
    category: 'Toys',
    label: 'Popular',
    description: 'Shimmering foam-filled bottles for tactile sensory play.',
    image: '/images/product-2.svg',
    accent: 'from-fuchsia-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Bubble Burst Wand',
    price: '$8.50',
    category: 'Outdoor',
    label: 'Limited',
    description: 'Create huge bubbles with this fun outdoor activity wand.',
    image: '/images/product-3.svg',
    accent: 'from-green-400 to-teal-500',
  },
  {
    id: 4,
    name: 'Retro Brick Puzzle',
    price: '$14.99',
    category: 'Kids',
    label: 'Hot',
    description: 'Stackable block puzzle with bright retro shapes for creative play.',
    image: '/images/product-4.svg',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    id: 5,
    name: 'Sour Strawberry Sauce',
    price: '$11.20',
    category: 'Candy',
    label: 'Trending',
    description: 'Tangy strawberry sauce with a sweet sour twist for snacks.',
    image: '/images/product-5.svg',
    accent: 'from-rose-500 to-red-500',
  },
  {
    id: 6,
    name: 'Fizzy Fruit Jelly',
    price: '$7.95',
    category: 'Snacks',
    label: 'Best Seller',
    description: 'Juicy jelly candy with fizzy flavor explosions in every bite.',
    image: '/images/product-6.svg',
    accent: 'from-violet-500 to-purple-600',
  },
];

export default products;
