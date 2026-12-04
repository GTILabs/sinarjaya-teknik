export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  description: string;
  problems: string[];
  /** Biaya kunjungan & pengecekan (estimasi, dikonfirmasi admin). */
  checkFee: number;
};

export const services: Service[] = [
  {
    slug: "service-kulkas",
    name: "Service Kulkas",
    short: "Kulkas 1 pintu, 2 pintu, side by side, semua merk.",
    image: "/images/services/kulkas.jpg",
    description:
      "Kulkas tidak dingin, bunga es menumpuk, atau kompresor mati? Teknisi kami datang ke rumah Anda, mengecek kerusakan, lalu memperbaiki di tempat setelah biaya disepakati.",
    problems: [
      "Kulkas tidak dingin / kurang dingin",
      "Bunga es menumpuk (no-frost bermasalah)",
      "Kompresor mati atau bunyi kasar",
      "Isi ulang freon & tambal kebocoran",
      "Ganti thermostat, timer, karet pintu",
    ],
    checkFee: 50000,
  },
  {
    slug: "service-mesin-cuci",
    name: "Service Mesin Cuci",
    short: "Mesin cuci 1 tabung, 2 tabung, front & top loading.",
    image: "/images/services/mesin-cuci.jpg",
    description:
      "Mesin cuci tidak berputar, bocor, atau tidak bisa membuang air? Kami melayani perbaikan mesin cuci semua tipe dan merk langsung di lokasi Anda.",
    problems: [
      "Tidak berputar / pengering mati",
      "Air tidak masuk atau tidak terbuang",
      "Bocor dan bunyi berisik",
      "Error code pada mesin cuci otomatis",
      "Ganti motor, pompa drain, V-belt, kapasitor",
    ],
    checkFee: 50000,
  },
  {
    slug: "service-freezer",
    name: "Service Freezer",
    short: "Chest freezer & upright freezer rumah tangga dan usaha.",
    image: "/images/services/freezer.jpg",
    description:
      "Freezer untuk usaha frozen food atau es krim bermasalah? Kami tangani cepat agar stok Anda tetap aman.",
    problems: [
      "Freezer tidak membeku",
      "Kompresor panas / sering mati",
      "Kebocoran pipa & isi freon",
      "Ganti thermostat dan kipas",
    ],
    checkFee: 75000,
  },
  {
    slug: "service-showcase",
    name: "Service Showcase",
    short: "Showcase minuman & display cooler untuk toko dan kafe.",
    image: "/images/services/showcase.jpg",
    description:
      "Showcase yang tidak dingin langsung berdampak pada penjualan. Teknisi kami siap datang ke toko, minimarket, atau kafe Anda.",
    problems: [
      "Showcase tidak dingin",
      "Kaca berembun / berair",
      "Lampu dan kipas mati",
      "Isi freon & ganti kompresor",
    ],
    checkFee: 75000,
  },
  {
    slug: "service-chiller",
    name: "Service Chiller",
    short: "Chiller usaha, restoran, dan kebutuhan komersial.",
    image: "/images/services/chiller.jpg",
    description:
      "Perawatan dan perbaikan chiller untuk restoran, hotel, dan usaha kuliner agar suhu tetap stabil.",
    problems: [
      "Suhu tidak stabil",
      "Kompresor tidak bekerja",
      "Kebocoran refrigeran",
      "Perawatan berkala",
    ],
    checkFee: 100000,
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
