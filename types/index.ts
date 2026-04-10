export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  reviews: number;
  cuisine: string;
  priceRange: string;
  distance: string;
  image: string;
  tags: string[];
  isOpen: boolean;
  deliveryTime: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Deal {
  id: number;
  title: string;
  description: string;
  discount: string;
  restaurant: string;
  bgColor: string;
}

export interface TimeSlot {
  id: number;
  time: string;
  available: boolean;
}
