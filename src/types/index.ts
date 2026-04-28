export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  images: string[];
  farmer: Farmer;
  stock: number;
  unit: string;
  organic: boolean;
  harvestDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Farmer {
  id: string;
  name: string;
  location: string;
  rating: number;
  image?: string;
  verified: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'farmer' | 'buyer' | 'admin';
  avatar?: string;
  location?: string;
  phone?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
