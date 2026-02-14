export interface Dish {
  id: string;
  name: string;
  restaurant: string;
  cuisineTags: string[];
  description: string;
  imageUrl: string;
  price: string;
  rating: number;
  calories?: number;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
}

export interface Favorite {
  id: string;
  dishId: string;
  savedAt: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: number;
  seenDishIds: string[];
}

export type SwipeDirection = "left" | "right";
