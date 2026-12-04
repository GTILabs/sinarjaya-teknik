export type BusinessSettings = {
  /** Alamat workshop / lokasi pengambilan. Kosong = tidak ditampilkan. */
  address: string;
  /** Jam operasional, satu baris per hari/rentang. */
  hours: string;
  /** Kata kunci / alamat yang ditampilkan di peta. */
  mapQuery: string;
  /** Zoom peta Google Maps (10–18). */
  mapZoom: number;
};

export const defaultSettings: BusinessSettings = {
  address: "",
  hours: "",
  mapQuery: "Kota Bandung, Jawa Barat",
  mapZoom: 11,
};

export function mapEmbedUrl(s: BusinessSettings) {
  const q = s.address || s.mapQuery;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${s.mapZoom}&output=embed`;
}

export function mapLinkUrl(s: BusinessSettings) {
  const q = s.address || s.mapQuery;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
