import type { Product } from "@/types/shop";

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const products: Product[] = [
  { id: "sf-001", name: "Everyday Ceramic Mug", category: "Home", price: 18, compareAt: 24, image: photo("photo-1514228742587-6b1558fcca3d"), description: "A balanced stoneware mug with a soft satin glaze, made for a slower morning routine.", rating: 4.8, reviews: 128, stock: 32, badge: "Bestseller" },
  { id: "sf-002", name: "Cloud Knit Throw", category: "Home", price: 64, image: photo("photo-1600210492486-724fe5c67fb0"), description: "A soft, textured throw blanket that adds a cozey layer to your sofa or reading chair.", rating: 4.7, reviews: 86, stock: 14, badge: "Popular" },
  { id: "sf-003", name: "Ridge Glass Carafe", category: "Home", price: 38, image: photo("photo-1578500494198-246f612d3b3d"), description: "A clear ribbed glass carafe for everyday water service and relaxed table settings.", rating: 4.6, reviews: 42, stock: 0 },
  { id: "sf-004", name: "Arc Desk Lamp", category: "Office", price: 89, compareAt: 110, image: photo("photo-1507473885765-e6ed057f782c"), description: "A compact adjustable lamp with a warm, focused glow for desks and bedside tables.", rating: 4.9, reviews: 64, stock: 9, badge: "New" },
  { id: "sf-005", name: "Field Notes Set", category: "Office", price: 16, image: photo("photo-1455390582262-044cdead277a"), description: "Three pocket-sized notebooks with smooth paper for lists, sketches, and ideas.", rating: 4.5, reviews: 211, stock: 48 },
  { id: "sf-006", name: "Studio Wireless Headphones", category: "Tech", price: 129, compareAt: 159, image: photo("photo-1505740420928-5e560c06d30e"), description: "Comfortable over-ear listening with clear sound and a simple tactile control set.", rating: 4.7, reviews: 193, stock: 17, badge: "Save 19%" },
  { id: "sf-007", name: "Pocket Bluetooth Speaker", category: "Tech", price: 54, image: photo("photo-1608043152269-423dbba4e7e1"), description: "A portable speaker with a durable woven finish and room-filling everyday sound.", rating: 4.4, reviews: 77, stock: 25 },
  { id: "sf-008", name: "Daybreak Sunglasses", category: "Accessories", price: 72, image: photo("photo-1511499767150-a48a237f0083"), description: "Lightweight frames with a timeless silhouette, presented with a protective case.", rating: 4.6, reviews: 51, stock: 12 },
  { id: "sf-009", name: "Contour Water Bottle", category: "Outdoors", price: 32, image: photo("photo-1602143407151-7111542de6e8"), description: "A reusable insulated bottle sized for daily commutes, walks, and weekend trips.", rating: 4.8, reviews: 303, stock: 36 },
  { id: "sf-010", name: "Canvas Weekender", category: "Outdoors", price: 108, compareAt: 128, image: photo("photo-1553062407-98eeb64c6a62"), description: "A roomy carryall with sturdy handles and pockets for short trips and gym days.", rating: 4.5, reviews: 98, stock: 8, badge: "New" },
  { id: "sf-011", name: "Linen Table Runner", category: "Home", price: 42, image: photo("photo-1603199506016-b9a594b593c0"), description: "A relaxed woven runner that brings subtle texture to everyday dining.", rating: 4.3, reviews: 34, stock: 22 },
  { id: "sf-012", name: "Minimal Analog Watch", category: "Accessories", price: 145, image: photo("photo-1524805444758-089113d48a6d"), description: "A clean everyday watch with a comfortable strap and easy-to-read dial.", rating: 4.8, reviews: 120, stock: 5 },
  { id: "sf-013", name: "Softcover Planner", category: "Office", price: 39.99, image: photo("photo-1544816155-12df9643f363"), description: "A thoughtfully arranged weekly planner with room for notes and priorities.", rating: 4.6, reviews: 69, stock: 19 },
  { id: "sf-014", name: "Travel Coffee Press", category: "Outdoors", price: 58, image: photo("photo-1495474472287-4d71bcdd2085"), description: "A compact press for making a fresh cup at home, at work, or away for the weekend.", rating: 4.4, reviews: 47, stock: 11 },
  { id: "sf-015", name: "Canvas Market Tote", category: "Accessories", price: 39.99, image: photo("photo-1590874103328-eac38a683ce7"), description: "A durable canvas carry tote with a wide opening and reinforced shoulder handles.", rating: 4.7, reviews: 154, stock: 27, badge: "Customer pick" },
  { id: "sf-016", name: "Pebble Wireless Charger", category: "Tech", price: 46, image: photo("photo-1586953208448-b95a79798f07"), description: "A compact wireless charging pad with a soft-touch finish for a tidy desk.", rating: 4.2, reviews: 38, stock: 0 },
];

export const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];
export function getProduct(id: string) { return products.find((product) => product.id === id); }
