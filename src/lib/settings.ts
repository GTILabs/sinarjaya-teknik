export type BusinessSettings = {
  /** Alamat workshop / lokasi pengambilan. Kosong = tidak ditampilkan. */
  address: string;
  /** Jam operasional, satu baris per hari/rentang. */
  hours: string;
  /**
   * Lokasi peta: koordinat "lat,lng" (pin paling tepat) atau kata kunci/alamat.
   * Koordinat selalu dipakai untuk peta; jika berupa teks, alamat lebih diutamakan.
   */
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

const COORDS = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/;

/** Koordinat dari `mapQuery` bila berformat "lat,lng". */
export function parseCoords(q: string) {
  const m = COORDS.exec(q);
  if (!m) return null;
  const lat = Number(m[1]);
  const lng = Number(m[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}

export function mapEmbedUrl(s: BusinessSettings) {
  const c = parseCoords(s.mapQuery);
  const q = c ? `${c.lat},${c.lng}` : s.address || s.mapQuery;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${s.mapZoom}&output=embed`;
}

export function mapLinkUrl(s: BusinessSettings) {
  // Alamat teks menghasilkan kartu tempat yang lebih informatif di Google Maps.
  const c = parseCoords(s.mapQuery);
  const q = s.address || (c ? `${c.lat},${c.lng}` : s.mapQuery);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
