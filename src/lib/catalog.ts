import {
  Smartphone, Laptop, Headphones, Watch, Tablet, Cable, Microwave, Gamepad2,
  type LucideIcon,
} from "lucide-react";

export type Availability = "Disponível" | "Sob consulta" | "Indisponível";

export interface Category { slug: string; name: string; icon: LucideIcon }
export interface Product {
  code: string; name: string; category: string; icon: LucideIcon;
  rating: number; reviews: number; price: number; oldPrice?: number;
  badge?: "novo"; availability: Availability; addedDaysAgo: number; sold: number;
}

export const CATEGORIES: Category[] = [
  { slug: "smartphones", name: "Smartphones", icon: Smartphone },
  { slug: "notebooks", name: "Notebooks", icon: Laptop },
  { slug: "auscultadores", name: "Auscultadores", icon: Headphones },
  { slug: "smartwatches", name: "Smartwatches", icon: Watch },
  { slug: "tablets", name: "Tablets", icon: Tablet },
  { slug: "acessorios", name: "Acessórios", icon: Cable },
  { slug: "eletrodomesticos", name: "Eletrodomésticos", icon: Microwave },
  { slug: "gaming", name: "Gaming", icon: Gamepad2 },
];

export const PRODUCTS: Product[] = [
  { code: "PROD-000001", name: "Smartphone Galaxy S25", category: "smartphones", icon: Smartphone, rating: 4.8, reviews: 124, price: 950000, oldPrice: 1120000, availability: "Disponível", addedDaysAgo: 20, sold: 310 },
  { code: "PROD-000002", name: "Notebook ProBook", category: "notebooks", icon: Laptop, rating: 4.7, reviews: 98, price: 720000, oldPrice: 900000, availability: "Disponível", addedDaysAgo: 40, sold: 180 },
  { code: "PROD-000003", name: "AirPods Pro", category: "auscultadores", icon: Headphones, rating: 4.9, reviews: 210, price: 380000, badge: "novo", availability: "Sob consulta", addedDaysAgo: 3, sold: 260 },
  { code: "PROD-000004", name: "Smartwatch Ultra", category: "smartwatches", icon: Watch, rating: 4.8, reviews: 176, price: 420000, oldPrice: 470000, availability: "Disponível", addedDaysAgo: 12, sold: 150 },
  { code: "PROD-000005", name: "PlayStation 5", category: "gaming", icon: Gamepad2, rating: 4.9, reviews: 320, price: 1200000, availability: "Indisponível", addedDaysAgo: 60, sold: 420 },
  { code: "PROD-000006", name: "Tablet Tab S9", category: "tablets", icon: Tablet, rating: 4.6, reviews: 64, price: 610000, oldPrice: 680000, availability: "Disponível", addedDaysAgo: 5, sold: 90 },
  { code: "PROD-000007", name: "Air Fryer Digital 5L", category: "eletrodomesticos", icon: Microwave, rating: 4.5, reviews: 52, price: 95000, badge: "novo", availability: "Disponível", addedDaysAgo: 2, sold: 75 },
];

export const PROVINCES = [
  "Bengo","Benguela","Bié","Cabinda","Cuando Cubango","Cuanza Norte","Cuanza Sul","Cunene","Huambo",
  "Huíla","Luanda","Lunda Norte","Lunda Sul","Malanje","Moxico","Namibe","Uíge","Zaire",
];

export function formatKz(v: number) {
  return "Kz " + v.toLocaleString("pt-PT").replace(/\s|\u202f|\u00a0/g, ".");
}

export function discountPercent(p: Product) {
  return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
}
