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

export type Testimonial = {
  name: string;
  comment: string;
  rating: number;
  avatar: string;
};

// Firestore document for a food review
export type FoodReview = {
  id?: string; // Optional because it's added after Firestore creation
  menuItemId: string;
  reviewerName: string;
  rating: number;
  reviewText: string;
  photoUrl?: string;
  createdAt: any; // Firestore ServerTimestamp
};

// Firestore document for an experience comment
export type ExperienceComment = {
  id?: string; // Optional because it's added after Firestore creation
  commenterName: string;
  commentText: string;
  createdAt: any; // Firestore ServerTimestamp
};
