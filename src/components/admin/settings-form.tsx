"use client";

import { startTransition, useActionState, useState } from "react";
import { Button } from "@heroui/react";
import { CheckCircle2, Save } from "lucide-react";
import { saveSettings, type SettingsFormState } from "@/app/admin/actions/settings";
import { TextArea, TextInput } from "@/components/form-field";
import { mapEmbedUrl, type BusinessSettings } from "@/lib/settings";

export function SettingsForm({ settings }: { settings: BusinessSettings }) {
  const [state, action, pending] = useActionState<SettingsFormState, FormData>(saveSettings, {});
  const [draft, setDraft] = useState(settings);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-ink/10">
        <TextArea
          label="Alamat workshop / lokasi pengambilan"
          name="address"
          rows={3}
          defaultValue={settings.address}
          onBlur={(e) => setDraft((d) => ({ ...d, address: e.target.value }))}
          hint="Kosongkan jika tidak ingin menampilkan alamat. Jika diisi, peta menunjuk ke alamat ini."
        />
        <TextArea
          label="Jam operasional"
          name="hours"
          rows={4}
          defaultValue={settings.hours}
          placeholder={"Senin–Sabtu: 08.00–17.00\nMinggu: dengan janji"}
          hint="Satu baris per hari / rentang hari."
        />
        <TextInput
          label="Lokasi peta"
          name="mapQuery"
          defaultValue={settings.mapQuery}
          onBlur={(e) => setDraft((d) => ({ ...d, mapQuery: e.target.value }))}
          hint="Paling tepat: koordinat “lat,lng” (klik kanan titik di Google Maps → salin angka koordinat). Bisa juga kata kunci, mis. “Kota Bandung”."
        />
        <div>
          <label htmlFor="mapZoom" className="mb-1.5 block text-sm font-medium text-ink">
            Zoom peta: <span className="font-mono">{draft.mapZoom}</span>
          </label>
          <input
            id="mapZoom"
            type="range"
            name="mapZoom"
            min={10}
            max={18}
            defaultValue={settings.mapZoom}
            onChange={(e) => setDraft((d) => ({ ...d, mapZoom: Number(e.target.value) }))}
            className="w-full accent-[var(--color-safety)]"
          />
          <p className="mt-1 text-xs text-ink/50">10–12 untuk area kota, 15–17 untuk titik alamat.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" variant="primary" isPending={pending}>
            <Save className="size-4" aria-hidden /> Simpan pengaturan
          </Button>
          {state.ok && !pending && (
            <span role="status" className="flex items-center gap-1 text-sm text-ink/70">
              <CheckCircle2 className="size-4 text-success" aria-hidden /> Tersimpan
            </span>
          )}
          {state.error && (
            <span role="alert" className="text-sm text-danger">
              {state.error}
            </span>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-white p-3 ring-1 ring-ink/10">
        <p className="px-3 pt-2 pb-3 text-sm font-medium text-ink">Pratinjau peta</p>
        <iframe
          title="Pratinjau peta"
          src={mapEmbedUrl(draft)}
          className="h-[420px] w-full rounded-md border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </form>
  );
}
