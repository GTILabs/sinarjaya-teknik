# Sinar Jaya Teknik Bandung — Web Commerce

Website service elektronik panggilan + toko sparepart untuk **Sinar Jaya Teknik Bandung**
(versi baru dari https://sinarjayateknikbandung.com/).

**Produksi:** https://sinarjayateknik.gtilabs.id (Vercel, DNS di Cloudflare: `A sinarjayateknik → 76.76.21.21`, DNS only).

## Stack

- Next.js 16 (App Router, Cache Components / Partial Prerendering, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 4
- HeroUI v3 (Button, Accordion, Modal, Toast)
- Neon Postgres (Vercel Marketplace, region `sin1`) + Vercel Blob (foto produk)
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
| `/admin` | Panel admin: kelola produk (+ foto), biaya & deskripsi layanan, alamat/jam buka/peta |

Checkout belum memakai payment gateway: pesanan dikonfirmasi admin via WhatsApp
(stok, ongkir, metode pembayaran).

## Panel admin (`/admin`)

- **Produk:** tambah/ubah/hapus sparepart, harga, harga coret, stok, unggulan, tampil/sembunyi, upload foto (JPG/PNG/WEBP ≤ 3 MB).
- **Layanan:** biaya pengecekan, ringkasan, deskripsi & daftar keluhan.
- **Pengaturan:** alamat, jam operasional, lokasi & zoom peta (Google Maps embed).

Perubahan langsung tampil di situs tanpa deploy ulang (cache di-invalidate dengan `updateTag`).
Katalog awal masih **data contoh** — ganti lewat panel admin sebelum dipromosikan.

### Environment variable

| Nama | Keterangan |
| --- | --- |
| `DATABASE_URL` | Otomatis dari integrasi Neon. Tanpa ini situs memakai data contoh (read-only). |
| `BLOB_READ_WRITE_TOKEN` | Otomatis dari Vercel Blob store `sinarjaya-teknik-foto`. |
| `ADMIN_PASSWORD` | **Wajib diisi sendiri** — password login admin. |
| `SESSION_SECRET` | String acak untuk menandatangani cookie sesi admin. |

```bash
vercel env add ADMIN_PASSWORD production   # isi password admin
vercel env pull .env.local                 # tarik env untuk lokal
bun run db:setup                           # buat tabel & isi data awal (idempotent)
```

Untuk dev lokal, taruh `ADMIN_PASSWORD` & `SESSION_SECRET` di `.env.development.local`
(tidak ikut di-commit dan tidak tertimpa `vercel env pull`).

## Menjalankan

```bash
bun install
bun dev         # http://localhost:3000
bun run build && bun start
bun run lint
```
