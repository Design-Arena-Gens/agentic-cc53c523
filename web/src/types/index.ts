export type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
};

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string | null;
  ingredients?: string[];
  isFeatured?: boolean;
  isOffer?: boolean;
  discountPercentage?: number;
};

export type Offer = {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  validUntil?: string;
};

export type CartItem = MenuItem & {
  quantity: number;
  notes?: string;
};

export type UserProfile = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  language: "ar" | "en";
  notificationsEnabled: boolean;
  favoriteCategoryId?: string | null;
  avatarUrl?: string | null;
};
