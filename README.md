# Sinar Jaya Teknik Bandung — Web Commerce

Website service elektronik panggilan + toko sparepart untuk **Sinar Jaya Teknik Bandung**
(versi baru dari https://sinarjayateknikbandung.com/).

**Produksi:** https://sinarjayateknik.gtilabs.id (Vercel, DNS di Cloudflare: `A sinarjayateknik → 76.76.21.21`, DNS only).

## Stack

- Next.js 16 (App Router, Cache Components / Partial Prerendering, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 4
- HeroUI v3 (Button, Accordion, Modal, Toast)
- lucide-react (ikon)

## Fitur

| Halaman | Keterangan |
| --- | --- |
| `/` | Beranda: hero, cara kerja, layanan, sparepart unggulan, kenapa kami, galeri, FAQ, CTA |
| `/layanan`, `/layanan/[slug]` | Daftar & detail 5 layanan (kulkas, mesin cuci, freezer, showcase, chiller) + sparepart terkait |
| `/booking` | Form booking teknisi → dikirim ke WhatsApp admin (`?layanan=<slug>` untuk preset) |
| `/toko`, `/toko/[slug]` | Katalog sparepart (filter kategori, cari, urutkan) & detail produk (JSON-LD Product) |
| `/keranjang` | Keranjang (tersimpan di `localStorage`, sinkron antar tab) |
| `/checkout` | Data pemesan & pengiriman → pesanan + kode order dikirim ke WhatsApp admin |
| `/galeri`, `/tentang-kami`, `/kontak` | Galeri dengan lightbox, profil usaha, kontak (JSON-LD LocalBusiness) |
| `sitemap.xml`, `robots.txt` | SEO |

Checkout belum memakai payment gateway: pesanan dikonfirmasi admin via WhatsApp
(stok, ongkir, metode pembayaran).

## Data yang perlu disesuaikan

- `src/lib/site.ts` — nama, nomor telepon/WA, area layanan.
- `src/lib/services.ts` — deskripsi & **biaya pengecekan** (angka saat ini estimasi).
- `src/lib/products.ts` — **katalog sparepart masih data contoh** (nama, harga, stok).
  Situs lama tidak punya katalog, jadi wajib diganti dengan data asli sebelum go-live.
- Foto di `public/images` diambil dari situs lama.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```
