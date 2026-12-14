import { MenuItem } from '../data/types'

export const CATEGORIES = [
  'All',
  'Starters',
  'Burgers',
  'Mains',
  'Desserts',
  'Beverages',
  'Alcohols',
];

export const MOCK_MENU: MenuItem[] = [
  {
    id: '1',
    category: 'Starters',
    name: 'Crispy Calamari Strips',
    description: 'Tender calamari lightly dusted in lemon-pepper flour, served with homemade tartar sauce.',
    base_price: 85.0,
    image_url: 'https://unsplash.com',
    customization_config: {
      extras: [
        { name: 'Extra Tartar Sauce', price: 15.0 },
        { name: 'Garlic Bread Roll', price: 22.0 },
      ],
      removableIngredients: ['Lemon Wedge', 'Parsley Garnish'],
    },
  },
  {
    id: '2',
    category: 'Burgers',
    name: 'Smokehouse Beef Burger',
    description: '200g pure flame-grilled beef patty, aged cheddar, caramelized onions, lettuce, tomato, and smoky BBQ sauce.',
    base_price: 135.0,
    image_url: 'https://unsplash.com',
    customization_config: {
      sides: {
        maxSelect: 1,
        includedInPrice: true,
        options: ['Slap Chips', 'Side Salad', 'Onion Rings'],
      },
      drinks: [
        { name: 'Coke 330ml', price: 0 },
        { name: 'Sprite 330ml', price: 0 },
        { name: 'Chocolate Milkshake', price: 28.0 },
      ],
      extras: [
        { name: 'Extra Beef Patty', price: 40.0 },
        { name: 'Extra Cheddar Slice', price: 15.0 },
        { name: 'Crispy Bacon', price: 22.0 },
      ],
      removableIngredients: ['Lettuce', 'Tomato', 'Caramelized Onions', 'BBQ Sauce'],
    },
  },
  {
    id: '3',
    category: 'Mains',
    name: 'Flame-Grilled Quarter Chicken & Sides',
    description: 'Succulent flame-grilled chicken basted in your choice of lemon & herb or peri-peri marinade.',
    base_price: 145.0,
    image_url: 'https://unsplash.com',
    customization_config: {
      sides: {
        maxSelect: 2,
        includedInPrice: true,
        options: ['Pap & Chakalaka', 'Chips', 'Creamed Spinach', 'Butternut'],
      },
      drinks: [
        { name: 'Fanta Orange 330ml', price: 0 },
        { name: 'Still Water 500ml', price: 0 },
        { name: 'Iced Tea Peach', price: 18.0 },
      ],
      extras: [
        { name: 'Peri-Peri Sauce Tub', price: 15.0 },
        { name: 'Extra Portion Pap', price: 25.0 },
      ],
      removableIngredients: ['Peri-Peri Basting', 'Coriander Garnish'],
    },
  },
  {
    id: '4',
    category: 'Desserts',
    name: 'Warm Malva Pudding',
    description: 'Traditional South African baked apricot sponge pudding served warm with vanilla custard.',
    base_price: 68.0,
    image_url: 'https://unsplash.com',
    customization_config: {
      extras: [
        { name: 'Scoop of Vanilla Ice Cream', price: 18.0 },
        { name: 'Extra Warm Custard', price: 12.0 },
      ],
    },
  },
  {
    id: '5',
    category: 'Beverages',
    name: 'Fresh Berry & Mint Cooler',
    description: 'Crushed mixed berries, fresh garden mint, lime juice, and sparkling soda over crushed ice.',
    base_price: 45.0,
    image_url: 'https://unsplash.com',
    customization_config: {
      removableIngredients: ['Ice', 'Fresh Mint'],
    },
  },
  {
    id: '6',
    category: 'Alcohols',
    name: 'Craft Draught Lager (500ml)',
    description: 'Crisp, cold-filtered local craft lager served in a chilled glass (18+ only).',
    base_price: 55.0,
    image_url: 'https://unsplash.com',
    customization_config: {},
  },
];
