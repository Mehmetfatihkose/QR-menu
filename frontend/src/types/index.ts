export interface Category {
  id: number;
  name: string;
  active: boolean;
  sort_order: number;
}

export interface Product {
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number; // kuruş
  image_url: string | null;
  active: boolean;
  sort_order: number;
}

export interface User {
  id: number;
  email: string;
  role: string;
}
