"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@heroui/react";
import { CheckCircle2, Send } from "lucide-react";
import { EmptyCart } from "@/components/cart-view";
import { SelectInput, TextArea, TextInput } from "@/components/form-field";
import { cart, useCart, type CartItem } from "@/lib/cart-store";
import { formatRupiah, site, waLink } from "@/lib/site";

const deliveryOptions = [
  { id: "kirim", label: "Kirim ke alamat", note: "Ongkir dikonfirmasi admin" },
  { id: "pasang", label: "Kirim + dipasang teknisi", note: "Biaya pasang dikonfirmasi admin" },
  { id: "ambil", label: "Ambil sendiri", note: "Lokasi pengambilan diinfokan admin" },
] as const;

function makeOrderCode() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SJT-${ymd}-${rand}`;
}

function buildMessage(code: string, items: CartItem[], total: number, f: FormData) {
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const delivery = deliveryOptions.find((o) => o.id === get("pengiriman"));
  return [
    `*PESANAN SPAREPART — ${code}*`,
    "",
    ...items.map(
      (i, n) => `${n + 1}. ${i.product.name} × ${i.qty} = ${formatRupiah(i.subtotal)}`,
    ),
    "",
    `Subtotal : ${formatRupiah(total)}`,
    `Pengiriman : ${delivery?.label ?? "-"}`,
    "",
    `Nama : ${get("nama")}`,
    `No. HP : ${get("hp")}`,
    `Alamat : ${get("alamat") || "-"}`,
    `Kota : ${get("kota")}`,
    `Catatan : ${get("catatan") || "-"}`,
    "",
    "Mohon konfirmasi stok, ongkir dan total pembayaran. Terima kasih.",
  ].join("\n");
}

export function CheckoutForm() {
  const { items, total } = useCart();
  const [delivery, setDelivery] = useState<string>("kirim");
  const [done, setDone] = useState<{ code: string; message: string } | null>(null);

  if (done) {
    return (
      <div className="mt-8 rounded-lg bg-white p-10 text-center ring-1 ring-ink/10">
        <CheckCircle2 className="mx-auto size-12 text-success" strokeWidth={1.5} aria-hidden />
        <p className="mt-4 font-display text-3xl font-bold text-ink uppercase">
          Pesanan terkirim
        </p>
        <p className="mt-2 text-ink/70">
          Kode pesanan Anda <span className="font-mono font-semibold text-ink">{done.code}</span>.
          Admin akan membalas di WhatsApp untuk konfirmasi stok, ongkir & pembayaran.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={waLink(done.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#25D366] px-5 py-3 font-semibold text-white"
          >
            Buka WhatsApp lagi
          </a>
          <Link href="/toko" className="rounded-md border border-ink/20 px-5 py-3 font-semibold text-ink">
            Kembali ke toko
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) return <EmptyCart />;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = makeOrderCode();
    const message = buildMessage(code, items, total, new FormData(e.currentTarget));
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    cart.clear();
    setDone({ code, message });
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
      <div className="space-y-8">
        <fieldset className="rounded-lg bg-white p-6 ring-1 ring-ink/10 sm:p-8">
          <legend className="float-left mb-5 w-full font-display text-2xl font-bold text-ink uppercase">
            Data pemesan
          </legend>
          <div className="clear-both grid gap-5 sm:grid-cols-2">
            <TextInput label="Nama lengkap" name="nama" required autoComplete="name" />
            <TextInput
              label="No. HP / WhatsApp"
              name="hp"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              pattern="^(\+62|62|0)8[0-9]{7,12}$"
              title="Contoh: 081234567890"
              placeholder="08xxxxxxxxxx"
            />
          </div>
        </fieldset>

        <fieldset className="rounded-lg bg-white p-6 ring-1 ring-ink/10 sm:p-8">
          <legend className="float-left mb-5 w-full font-display text-2xl font-bold text-ink uppercase">
            Pengiriman
          </legend>
          <div className="clear-both grid gap-3 sm:grid-cols-3">
            {deliveryOptions.map((o) => (
              <label
                key={o.id}
                className="flex cursor-pointer flex-col gap-1 rounded-md border border-ink/15 p-4 transition-colors has-checked:border-safety has-checked:bg-safety/5"
              >
                <span className="flex items-center gap-2 font-semibold text-ink">
                  <input
                    type="radio"
                    name="pengiriman"
                    value={o.id}
                    checked={delivery === o.id}
                    onChange={() => setDelivery(o.id)}
                    className="accent-[var(--color-safety)]"
                  />
                  {o.label}
                </span>
                <span className="pl-6 text-xs text-ink/55">{o.note}</span>
              </label>
            ))}
          </div>
          <div className="mt-5 grid gap-5">
            {delivery !== "ambil" && (
              <TextArea
                label="Alamat lengkap"
                name="alamat"
                required
                autoComplete="street-address"
                placeholder="Jalan, nomor, RT/RW, kelurahan, kecamatan, kota"
                hint={`Area layanan: ${site.area}.`}
              />
            )}
            <SelectInput label="Kota" name="kota" defaultValue="Bandung">
              <option>Bandung</option>
              <option>Cimahi</option>
              <option>Kab. Bandung</option>
              <option>Kab. Bandung Barat</option>
              <option>Lainnya</option>
            </SelectInput>
            <TextArea
              label="Catatan (opsional)"
              name="catatan"
              placeholder="mis. ukuran karet pintu 55×140 cm, tipe mesin cuci, dll."
            />
          </div>
        </fieldset>
      </div>

      <aside className="rounded-lg bg-ink p-6 text-white lg:sticky lg:top-32">
        <p className="font-mono text-xs tracking-widest text-safety uppercase">Pesanan Anda</p>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-4">
              <span className="text-white/80">
                {i.product.name} <span className="text-white/50">× {i.qty}</span>
              </span>
              <span className="shrink-0">{formatRupiah(i.subtotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
          <span>Subtotal</span>
          <span className="font-display text-3xl font-bold">{formatRupiah(total)}</span>
        </div>
        <p className="mt-2 text-xs text-white/50">
          Belum termasuk ongkir / biaya pemasangan. Total akhir & cara pembayaran
          dikonfirmasi admin via WhatsApp.
        </p>
        <Button type="submit" variant="primary" size="lg" fullWidth className="mt-6">
          <Send className="size-4" aria-hidden />
          Kirim Pesanan via WhatsApp
        </Button>
      </aside>
    </form>
  );
}
