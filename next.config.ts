import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alias produksi Vercel → domain utama (hindari konten duplikat di mesin pencari).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "sinarjaya-teknik.vercel.app" }],
        destination: "https://sinarjayateknik.gtilabs.id/:path*",
        permanent: true,
      },
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Foto produk yang diunggah dari panel admin (Vercel Blob).
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  experimental: {
    // Upload foto produk via Server Action (maks. 3 MB per foto + data form).
    serverActions: { bodySizeLimit: "4mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
