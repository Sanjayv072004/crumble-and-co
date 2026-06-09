export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Cakes' | 'Pastries' | 'Breads' | 'Beverages';
}

export interface CartLineItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderFormData {
  fullName: string;
  email: string;
  phone: string;
  specialInstructions?: string;
  pickupDate: string;
  pickupTime: string;
  cart: CartLineItem[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface SpecialtyItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge: string;
}
