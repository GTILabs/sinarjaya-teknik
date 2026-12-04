"use client";

import { use } from "react";
import { Button, toast } from "@heroui/react";
import { Send } from "lucide-react";
import { SelectInput, TextArea, TextInput } from "@/components/form-field";
import type { Service } from "@/lib/services";
import { waLink } from "@/lib/site";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export function BookingForm({
  services,
  searchParams,
}: {
  services: Service[];
  searchParams?: SearchParams;
}) {
  const params = searchParams ? use(searchParams) : {};
  const preset = typeof params.layanan === "string" ? params.layanan : "";
  const initial = services.some((s) => s.slug === preset) ? preset : services[0]?.slug ?? "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const service = services.find((s) => s.slug === get("layanan"));

    const message = [
      "*BOOKING TEKNISI — Sinar Jaya Teknik*",
      "",
      `Layanan : ${service?.name ?? "-"}`,
      `Merk/Tipe : ${get("merk") || "-"}`,
      `Keluhan : ${get("keluhan")}`,
      "",
      `Nama : ${get("nama")}`,
      `No. HP : ${get("hp")}`,
      `Alamat : ${get("alamat")}`,
      `Jadwal : ${get("tanggal") || "secepatnya"} (${get("waktu")})`,
    ].join("\n");

    window.open(waLink(message), "_blank", "noopener,noreferrer");
    toast.success("Booking dikirim ke WhatsApp admin");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <SelectInput
        label="Jenis layanan"
        name="layanan"
        defaultValue={initial}
        key={initial}
        required
      >
        {services.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.name}
          </option>
        ))}
      </SelectInput>
      <TextInput label="Merk / tipe unit" name="merk" placeholder="mis. Sharp 2 pintu" />
      <TextArea
        label="Keluhan"
        name="keluhan"
        required
        placeholder="mis. kulkas tidak dingin sejak 2 hari, kompresor bunyi"
        className="sm:col-span-2"
      />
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
      <TextArea
        label="Alamat lengkap"
        name="alamat"
        required
        autoComplete="street-address"
        placeholder="Jalan, nomor, RT/RW, kelurahan, kecamatan, kota"
        className="sm:col-span-2"
      />
      <TextInput label="Tanggal kunjungan" name="tanggal" type="date" />
      <SelectInput label="Waktu" name="waktu" defaultValue="Pagi (08.00–11.00)">
        <option>Pagi (08.00–11.00)</option>
        <option>Siang (11.00–14.00)</option>
        <option>Sore (14.00–17.00)</option>
      </SelectInput>
      <div className="sm:col-span-2">
        <Button type="submit" variant="primary" size="lg" fullWidth>
          <Send className="size-4" aria-hidden />
          Kirim Booking via WhatsApp
        </Button>
      </div>
    </form>
  );
}
