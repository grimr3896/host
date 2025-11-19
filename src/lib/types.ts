export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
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
