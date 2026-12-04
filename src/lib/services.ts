/**
 * Tipe layanan (aman untuk client & server).
 * Biaya & deskripsi layanan dikelola dari panel admin; JSON hanya data awal.
 */
import seed from "@/data/seed-services.json";

export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  description: string;
  problems: string[];
  /** Biaya kunjungan & pengecekan (dikonfirmasi admin). */
  checkFee: number;
};

export const seedServices = seed as Service[];
