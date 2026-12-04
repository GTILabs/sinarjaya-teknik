import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { hasDatabase, sql } from "@/lib/db";
import {
  seedProducts,
  type AdminProduct,
  type Product,
  type ProductCategory,
} from "@/lib/products";
import { seedServices, type Service } from "@/lib/services";
import { defaultSettings, type BusinessSettings } from "@/lib/settings";

export const TAGS = {
  products: "products",
  services: "services",
  settings: "settings",
} as const;

type ProductRow = {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compare_at: number | null;
  stock: number;
  unit: string;
  description: string;
  compatible: string;
  featured: boolean;
  image_url: string | null;
  active: boolean;
};

function toAdminProduct(r: ProductRow): AdminProduct {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    category: r.category,
    price: Number(r.price),
    compareAt: r.compare_at === null ? null : Number(r.compare_at),
    stock: Number(r.stock),
    unit: r.unit,
    description: r.description,
    compatible: r.compatible,
    featured: r.featured,
    imageUrl: r.image_url,
    active: r.active,
  };
}

function toPublic(p: AdminProduct): Product {
  const { id, active, ...rest } = p;
  void id;
  void active;
  return rest;
}

/* ---------- Publik (di-cache, invalidasi via updateTag dari admin) ---------- */

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(TAGS.products);
  cacheLife("max");
  if (!hasDatabase()) return seedProducts;
  const rows = (await sql()`
    select * from products where active = true
    order by featured desc, name asc
  `) as ProductRow[];
  return rows.map((r) => toPublic(toAdminProduct(r)));
}

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

type ServiceRow = {
  slug: string;
  name: string;
  short: string;
  image: string;
  description: string;
  problems: string[];
  check_fee: number;
};

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(TAGS.services);
  cacheLife("max");
  if (!hasDatabase()) return seedServices;
  const rows = (await sql()`select * from services order by sort asc`) as ServiceRow[];
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    short: r.short,
    image: r.image,
    description: r.description,
    problems: r.problems,
    checkFee: Number(r.check_fee),
  }));
}

export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug);
}

export type SitemapEntry = { slug: string; updatedAt: string | null };

/** Slug + waktu update terakhir untuk `lastModified` di sitemap. */
export async function getSitemapEntries(): Promise<{
  products: SitemapEntry[];
  services: SitemapEntry[];
}> {
  "use cache";
  cacheTag(TAGS.products, TAGS.services);
  cacheLife("max");
  if (!hasDatabase()) {
    return {
      products: seedProducts.map((p) => ({ slug: p.slug, updatedAt: null })),
      services: seedServices.map((s) => ({ slug: s.slug, updatedAt: null })),
    };
  }
  type Row = { slug: string; updated_at: Date | string };
  const toEntry = (r: Row): SitemapEntry => ({
    slug: r.slug,
    updatedAt: new Date(r.updated_at).toISOString(),
  });
  const [products, services] = await Promise.all([
    sql()`select slug, updated_at from products where active = true` as unknown as Promise<Row[]>,
    sql()`select slug, updated_at from services` as unknown as Promise<Row[]>,
  ]);
  return { products: products.map(toEntry), services: services.map(toEntry) };
}

export async function getSettings(): Promise<BusinessSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  if (!hasDatabase()) return defaultSettings;
  const rows = (await sql()`select value from settings where key = 'business'`) as {
    value: Partial<BusinessSettings>;
  }[];
  return { ...defaultSettings, ...(rows[0]?.value ?? {}) };
}

/* ---------- Admin (tanpa cache, selalu segar) ---------- */

export async function adminListProducts(): Promise<AdminProduct[]> {
  await requireAdmin();
  if (!hasDatabase()) return seedProducts.map((p, i) => ({ ...p, id: i + 1, active: true }));
  const rows = (await sql()`select * from products order by active desc, name asc`) as ProductRow[];
  return rows.map(toAdminProduct);
}

export async function adminGetProduct(id: number) {
  await requireAdmin();
  if (!hasDatabase()) return undefined;
  const rows = (await sql()`select * from products where id = ${id}`) as ProductRow[];
  return rows[0] ? toAdminProduct(rows[0]) : undefined;
}
