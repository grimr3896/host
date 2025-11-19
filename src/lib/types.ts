export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type Room = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageHint: string;
  amenities: string[];
  rate: number;
  capacity: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Drinks' | 'Desserts';
  image: string;
  imageHint: string;
};
