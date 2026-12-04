"use client";

import { Accordion } from "@heroui/react";

const faqs = [
  {
    q: "Berapa biaya pengecekan?",
    a: "Biaya kunjungan & pengecekan mulai Rp50.000 tergantung jenis unit. Jika perbaikan dilanjutkan, biaya pengecekan akan dipotong dari total biaya.",
  },
  {
    q: "Wilayah mana saja yang dilayani?",
    a: "Seluruh wilayah Kota Bandung, Cimahi dan sekitarnya. Untuk lokasi di luar area tersebut silakan konfirmasi via WhatsApp.",
  },
  {
    q: "Apakah pekerjaan bergaransi?",
    a: "Ya. Setiap pekerjaan service bergaransi sesuai dengan kesepakatan kedua belah pihak. Sparepart yang dipasang oleh teknisi kami juga ikut bergaransi.",
  },
  {
    q: "Bagaimana cara membayar pesanan sparepart?",
    a: "Setelah checkout, pesanan dikirim ke WhatsApp admin untuk konfirmasi stok & ongkir. Metode pembayaran (mis. transfer bank atau bayar di tempat) dikonfirmasi langsung oleh admin.",
  },
  {
    q: "Bisa sekalian dipasang teknisi?",
    a: "Bisa. Centang opsi pemasangan saat checkout, teknisi kami akan datang membawa sparepart dan memasangnya.",
  },
];

export function Faq() {
  return (
    <Accordion className="rounded-lg border border-ink/10 bg-white">
      {faqs.map((f) => (
        <Accordion.Item key={f.q}>
          <Accordion.Heading>
            <Accordion.Trigger className="font-semibold text-ink">
              {f.q}
              <Accordion.Indicator />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-ink/70">{f.a}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
