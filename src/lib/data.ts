import type { MenuItem } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const genericBreakfastImage = PlaceHolderImages.find(img => img.id === "generic-breakfast")?.imageUrl || '';
const genericBreakfastHint = PlaceHolderImages.find(img => img.id === "generic-breakfast")?.imageHint || '';
const genericLunchImage = PlaceHolderImages.find(img => img.id === "generic-lunch")?.imageUrl || '';
const genericLunchHint = PlaceHolderImages.find(img => img.id === "generic-lunch")?.imageHint || '';
const genericDinnerImage = PlaceHolderImages.find(img => img.id === "generic-dinner")?.imageUrl || '';
const genericDinnerHint = PlaceHolderImages.find(img => img.id === "generic-dinner")?.imageHint || '';
const genericDessertImage = PlaceHolderImages.find(img => img.id === "generic-dessert")?.imageUrl || '';
const genericDessertHint = PlaceHolderImages.find(img => img.id === "generic-dessert")?.imageHint || '';
const genericDrinkImage = PlaceHolderImages.find(img => img.id === "generic-drink")?.imageUrl || '';
const genericDrinkHint = PlaceHolderImages.find(img => img.id === "generic-drink")?.imageHint || '';

export const menuItems: MenuItem[] = [
  // Breakfast
  {
    id: 'b1',
    name: 'Elegance Continental',
    description: 'A selection of fresh pastries, seasonal fruits, yogurt, and artisanal cheeses.',
    price: 25,
    category: 'Breakfast',
    image: PlaceHolderImages.find(img => img.id === "continental-breakfast")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "continental-breakfast")?.imageHint || '',
  },
  {
    id: 'b2',
    name: 'Golden Pancakes',
    description: 'Fluffy buttermilk pancakes served with maple syrup, whipped cream, and fresh berries.',
    price: 18,
    category: 'Breakfast',
    image: PlaceHolderImages.find(img => img.id === "pancakes")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "pancakes")?.imageHint || '',
  },
  ...Array.from({ length: 48 }, (_, i) => ({
    id: `b${i + 3}`,
    name: `Breakfast Item ${i + 3}`,
    description: `This is a delicious breakfast item #${i + 3}.`,
    price: Math.floor(Math.random() * 10) + 15,
    category: 'Breakfast' as const,
    image: genericBreakfastImage,
    imageHint: genericBreakfastHint,
  })),
  // Lunch
  {
    id: 'l1',
    name: 'Royal Club Sandwich',
    description: 'Triple-decker sandwich with roasted turkey, crispy bacon, lettuce, tomato, and aioli.',
    price: 22,
    category: 'Lunch',
    image: PlaceHolderImages.find(img => img.id === "club-sandwich")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "club-sandwich")?.imageHint || '',
  },
  {
    id: 'l2',
    name: 'Grilled Salmon Salad',
    description: 'Freshly grilled salmon on a bed of mixed greens, with a lemon-dill vinaigrette.',
    price: 28,
    category: 'Lunch',
    image: PlaceHolderImages.find(img => img.id === "grilled-salmon")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "grilled-salmon")?.imageHint || '',
  },
  ...Array.from({ length: 48 }, (_, i) => ({
    id: `l${i + 3}`,
    name: `Lunch Item ${i + 3}`,
    description: `This is a delicious lunch item #${i + 3}.`,
    price: Math.floor(Math.random() * 15) + 20,
    category: 'Lunch' as const,
    image: genericLunchImage,
    imageHint: genericLunchHint,
  })),
  // Dinner
  {
    id: 'd1',
    name: 'Filet Mignon',
    description: '8oz center-cut filet, perfectly seasoned and served with truffle mashed potatoes.',
    price: 55,
    category: 'Dinner',
    image: PlaceHolderImages.find(img => img.id === "steak")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "steak")?.imageHint || '',
  },
  {
    id: 'd2',
    name: 'Lobster Risotto',
    description: 'Creamy Arborio risotto with succulent lobster chunks and a hint of saffron.',
    price: 45,
    category: 'Dinner',
    image: PlaceHolderImages.find(img => img.id === "pasta")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "pasta")?.imageHint || '',
  },
  ...Array.from({ length: 48 }, (_, i) => ({
    id: `d${i + 3}`,
    name: `Dinner Item ${i + 3}`,
    description: `This is a delicious dinner item #${i + 3}.`,
    price: Math.floor(Math.random() * 30) + 35,
    category: 'Dinner' as const,
    image: genericDinnerImage,
    imageHint: genericDinnerHint,
  })),
  // Desserts
  {
    id: 'ds1',
    name: 'Royal Cheesecake',
    description: 'Creamy New York style cheesecake with a berry compote and gold leaf.',
    price: 15,
    category: 'Desserts',
    image: PlaceHolderImages.find(img => img.id === "cheesecake")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "cheesecake")?.imageHint || '',
  },
  {
    id: 'ds2',
    name: 'Molten Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a warm, gooey center, served with vanilla bean ice cream.',
    price: 16,
    category: 'Desserts',
    image: PlaceHolderImages.find(img => img.id === "chocolate-lava-cake")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "chocolate-lava-cake")?.imageHint || '',
  },
  ...Array.from({ length: 48 }, (_, i) => ({
    id: `ds${i + 3}`,
    name: `Dessert Item ${i + 3}`,
    description: `This is a delicious dessert item #${i + 3}.`,
    price: Math.floor(Math.random() * 8) + 10,
    category: 'Desserts' as const,
    image: genericDessertImage,
    imageHint: genericDessertHint,
  })),
  // Drinks
  {
    id: 'dr1',
    name: 'Reserve Cabernet Sauvignon',
    description: 'A full-bodied red wine with notes of dark cherry and vanilla.',
    price: 18,
    category: 'Drinks',
    image: PlaceHolderImages.find(img => img.id === "wine")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "wine")?.imageHint || '',
  },
  {
    id: 'dr2',
    name: 'The Golden Hour',
    description: 'Our signature cocktail: champagne, elderflower liqueur, and a twist of lemon.',
    price: 20,
    category: 'Drinks',
    image: PlaceHolderImages.find(img => img.id === "cocktail")?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === "cocktail")?.imageHint || '',
  },
  ...Array.from({ length: 48 }, (_, i) => ({
    id: `dr${i + 3}`,
    name: `Drink Item ${i + 3}`,
    description: `This is a refreshing drink #${i + 3}.`,
    price: Math.floor(Math.random() * 10) + 8,
    category: 'Drinks' as const,
    image: genericDrinkImage,
    imageHint: genericDrinkHint,
  })),
];
