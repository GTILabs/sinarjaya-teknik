import type { Metadata } from "next";
import { site } from "@/lib/site";

const DEFAULT_IMAGE = "/images/ss.jpg";

/**
 * Metadata lengkap per halaman: title, description, canonical, Open Graph & Twitter.
 * `path` relatif (mis. "/toko") — di-resolve terhadap `metadataBase` di root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  const images = [{ url: image || DEFAULT_IMAGE, alt: imageAlt ?? fullTitle }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/** Potong teks untuk meta description (≤ 155 karakter, di batas kata). */
export function clampDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
