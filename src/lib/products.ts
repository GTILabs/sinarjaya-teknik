/**
 * Katalog suku cadang.
 *
 * CATATAN: Situs asli belum memiliki katalog produk. Data di bawah adalah
 * contoh awal (nama, harga, stok) dan WAJIB disesuaikan dengan stok & harga
 * sebenarnya sebelum go-live.
 */
export type ProductCategory =
  | "kulkas"
  | "mesin-cuci"
  | "freezer-showcase"
  | "freon"
  | "umum";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAt?: number;
  stock: number;
  unit: string;
  description: string;
  compatible: string;
  featured?: boolean;
};

export const categories: { id: ProductCategory; label: string }[] = [
  { id: "kulkas", label: "Sparepart Kulkas" },
  { id: "mesin-cuci", label: "Sparepart Mesin Cuci" },
  { id: "freezer-showcase", label: "Freezer & Showcase" },
  { id: "freon", label: "Freon & Refrigeran" },
  { id: "umum", label: "Komponen Umum" },
];

export const products: Product[] = [
  {
    slug: "thermostat-kulkas-1-pintu",
    name: "Thermostat Kulkas 1 Pintu",
    category: "kulkas",
    price: 65000,
    compareAt: 80000,
    stock: 24,
    unit: "pcs",
    description:
      "Thermostat pengatur suhu untuk kulkas 1 pintu. Solusi untuk kulkas yang terlalu dingin atau tidak dingin sama sekali.",
    compatible: "Sharp, Polytron, LG, Samsung (1 pintu)",
    featured: true,
  },
  {
    slug: "timer-defrost-kulkas",
    name: "Timer Defrost Kulkas 2 Pintu",
    category: "kulkas",
    price: 85000,
    stock: 15,
    unit: "pcs",
    description:
      "Timer defrost untuk kulkas no-frost 2 pintu. Mengatasi bunga es menumpuk di evaporator.",
    compatible: "Universal kulkas no-frost 2 pintu",
    featured: true,
  },
  {
    slug: "karet-pintu-kulkas",
    name: "Karet Pintu Kulkas (Custom Ukuran)",
    category: "kulkas",
    price: 120000,
    stock: 30,
    unit: "set",
    description:
      "Karet seal pintu kulkas dengan magnet, dibuat sesuai ukuran pintu kulkas Anda.",
    compatible: "Semua merk – sebutkan ukuran saat checkout",
  },
  {
    slug: "fan-motor-evaporator",
    name: "Fan Motor Evaporator Kulkas",
    category: "kulkas",
    price: 95000,
    stock: 12,
    unit: "pcs",
    description:
      "Motor kipas evaporator untuk sirkulasi udara dingin di kulkas 2 pintu.",
    compatible: "Kulkas 2 pintu no-frost",
  },
  {
    slug: "kompresor-kulkas-1-6-pk",
    name: "Kompresor Kulkas 1/6 PK",
    category: "kulkas",
    price: 950000,
    compareAt: 1100000,
    stock: 5,
    unit: "unit",
    description:
      "Kompresor pengganti untuk kulkas 1–2 pintu. Disarankan dipasang oleh teknisi kami agar bergaransi.",
    compatible: "Kulkas 1–2 pintu, refrigeran R134a",
    featured: true,
  },
  {
    slug: "kapasitor-mesin-cuci-10uf",
    name: "Kapasitor Mesin Cuci 10µF",
    category: "mesin-cuci",
    price: 25000,
    stock: 50,
    unit: "pcs",
    description:
      "Kapasitor motor untuk mesin cuci 2 tabung. Penyebab umum mesin cuci berdengung tapi tidak berputar.",
    compatible: "Mesin cuci 2 tabung semua merk",
    featured: true,
  },
  {
    slug: "motor-pengering-mesin-cuci",
    name: "Motor Pengering (Spin) Mesin Cuci",
    category: "mesin-cuci",
    price: 210000,
    stock: 8,
    unit: "pcs",
    description: "Dinamo spin untuk tabung pengering mesin cuci 2 tabung.",
    compatible: "Sanken, Sharp, Polytron, Aqua (2 tabung)",
  },
  {
    slug: "pompa-drain-mesin-cuci",
    name: "Pompa Drain Mesin Cuci",
    category: "mesin-cuci",
    price: 145000,
    stock: 10,
    unit: "pcs",
    description:
      "Pompa pembuangan air untuk mesin cuci front loading dan top loading otomatis.",
    compatible: "LG, Samsung, Electrolux (otomatis)",
    featured: true,
  },
  {
    slug: "water-inlet-valve",
    name: "Water Inlet Valve Mesin Cuci",
    category: "mesin-cuci",
    price: 110000,
    stock: 14,
    unit: "pcs",
    description:
      "Kran solenoid air masuk. Atasi mesin cuci yang air tidak mau masuk atau terus mengalir.",
    compatible: "Mesin cuci otomatis 1 tabung",
  },
  {
    slug: "v-belt-mesin-cuci",
    name: "V-Belt Mesin Cuci",
    category: "mesin-cuci",
    price: 35000,
    stock: 40,
    unit: "pcs",
    description: "Van belt pengganti untuk mesin cuci top loading.",
    compatible: "Top loading – sebutkan tipe saat checkout",
  },
  {
    slug: "thermostat-freezer",
    name: "Thermostat Chest Freezer",
    category: "freezer-showcase",
    price: 90000,
    stock: 10,
    unit: "pcs",
    description: "Thermostat untuk chest freezer dan box freezer usaha.",
    compatible: "Aqua, Sharp, GEA, RSA",
  },
  {
    slug: "fan-motor-showcase",
    name: "Fan Motor Showcase 10W",
    category: "freezer-showcase",
    price: 75000,
    stock: 18,
    unit: "pcs",
    description: "Motor kipas kondensor/evaporator untuk showcase minuman.",
    compatible: "Showcase 1–2 pintu",
  },
  {
    slug: "freon-r134a-1kg",
    name: "Freon R134a (1 kg)",
    category: "freon",
    price: 160000,
    stock: 20,
    unit: "kaleng",
    description: "Refrigeran R134a untuk kulkas, showcase, dan chiller.",
    compatible: "Kulkas & showcase berrefrigeran R134a",
    featured: true,
  },
  {
    slug: "freon-r600a",
    name: "Freon R600a (Hicool)",
    category: "freon",
    price: 95000,
    stock: 15,
    unit: "kaleng",
    description: "Refrigeran ramah lingkungan R600a untuk kulkas modern.",
    compatible: "Kulkas inverter & low watt",
  },
  {
    slug: "relay-ptc-kompresor",
    name: "Relay PTC Kompresor",
    category: "umum",
    price: 30000,
    stock: 45,
    unit: "pcs",
    description:
      "Relay starter kompresor. Penyebab umum kompresor 'tek-tek' tidak mau hidup.",
    compatible: "Kompresor kulkas & freezer",
  },
  {
    slug: "overload-protector",
    name: "Overload Protector",
    category: "umum",
    price: 25000,
    stock: 45,
    unit: "pcs",
    description: "Pengaman beban lebih untuk kompresor.",
    compatible: "Kompresor 1/8 – 1/4 PK",
  },
  {
    slug: "sensor-ntc",
    name: "Sensor Suhu NTC",
    category: "umum",
    price: 40000,
    stock: 3,
    unit: "pcs",
    description: "Sensor suhu untuk kulkas dan mesin cuci digital.",
    compatible: "Universal 5K / 10K",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(id: ProductCategory) {
  return categories.find((c) => c.id === id)?.label ?? id;
}
