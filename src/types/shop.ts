export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
};

export type CartLine = { productId: string; quantity: number };
export type ShopProfile = { id: string; name: string; email: string };
export type ShopOrder = {
  id: string;
  createdAt: string;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  lines: CartLine[];
  total: number;
  customer: { name: string; email: string; address: string; city: string; postalCode: string };
};
