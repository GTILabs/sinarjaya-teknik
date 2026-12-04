/**
 * Tipe & kategori produk (aman dipakai di client maupun server).
 * Data produk dikelola dari panel admin (/admin) dan disimpan di database.
 * `src/data/seed-products.json` hanya data contoh awal / fallback tanpa database.
 */
import seed from "@/data/seed-products.json";

export const productCategories = [
  "kulkas",
  "mesin-cuci",
  "freezer-showcase",
  "freon",
  "umum",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAt: number | null;
  stock: number;
  unit: string;
  description: string;
  compatible: string;
  featured: boolean;
  imageUrl: string | null;
};

export type AdminProduct = Product & { id: number; active: boolean };

export const categories: { id: ProductCategory; label: string }[] = [
  { id: "kulkas", label: "Sparepart Kulkas" },
  { id: "mesin-cuci", label: "Sparepart Mesin Cuci" },
  { id: "freezer-showcase", label: "Freezer & Showcase" },
  { id: "freon", label: "Freon & Refrigeran" },
  { id: "umum", label: "Komponen Umum" },
];

export const seedProducts = seed as Product[];

export function categoryLabel(id: ProductCategory) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function isCategory(value: string): value is ProductCategory {
  return (productCategories as readonly string[]).includes(value);
}
