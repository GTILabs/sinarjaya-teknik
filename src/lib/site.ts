export const site = {
  name: "Sinar Jaya Teknik Bandung",
  shortName: "Sinar Jaya Teknik",
  tagline: "Service Panggilan Kulkas, Mesin Cuci, Freezer, Chiller & Showcase",
  description:
    "Service elektronik panggilan bergaransi di Bandung, Cimahi dan sekitarnya. Perbaikan kulkas, mesin cuci, freezer, showcase dan chiller semua merk, plus toko suku cadang original.",
  url: "https://sinarjayateknikbandung.com",
  phoneDisplay: "0823 1899 2038",
  phoneTel: "+6282318992038",
  whatsapp: "6282318992038",
  area: "Kota Bandung, Cimahi dan sekitarnya",
  experienceYears: 10,
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/toko", label: "Toko Sparepart" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
] as const;

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const gallery = Array.from({ length: 19 }, (_, i) => ({
  src: `/images/gallery/g${i + 1}.jpg`,
  alt: `Dokumentasi pekerjaan service Sinar Jaya Teknik #${i + 1}`,
}));
