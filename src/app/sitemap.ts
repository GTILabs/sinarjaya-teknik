import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/layanan", "/toko", "/booking", "/galeri", "/tentang-kami", "/kontak"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/layanan/${s.slug}`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${site.url}/toko/${p.slug}`, priority: 0.6 })),
  ];
}
