import type { MetadataRoute } from "next";
import { getSitemapEntries } from "@/lib/data";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, services } = await getSitemapEntries();
  const latest = (list: { updatedAt: string | null }[]) =>
    list.reduce<string | undefined>(
      (max, e) => (e.updatedAt && (!max || e.updatedAt > max) ? e.updatedAt : max),
      undefined,
    );
  const productsUpdated = latest(products);
  const servicesUpdated = latest(services);
  const contentUpdated = latest([
    { updatedAt: productsUpdated ?? null },
    { updatedAt: servicesUpdated ?? null },
  ]);

  const pages: { path: string; priority: number; lastModified?: string }[] = [
    { path: "", priority: 1, lastModified: contentUpdated },
    { path: "/layanan", priority: 0.9, lastModified: servicesUpdated },
    { path: "/toko", priority: 0.9, lastModified: productsUpdated },
    { path: "/booking", priority: 0.7, lastModified: servicesUpdated },
    { path: "/galeri", priority: 0.5 },
    { path: "/tentang-kami", priority: 0.5 },
    { path: "/kontak", priority: 0.7 },
  ];

  return [
    ...pages.map((p) => ({
      url: `${site.url}${p.path}`,
      priority: p.priority,
      lastModified: p.lastModified,
    })),
    ...services.map((s) => ({
      url: `${site.url}/layanan/${s.slug}`,
      priority: 0.8,
      lastModified: s.updatedAt ?? undefined,
    })),
    ...products.map((p) => ({
      url: `${site.url}/toko/${p.slug}`,
      priority: 0.6,
      lastModified: p.updatedAt ?? undefined,
    })),
  ];
}
