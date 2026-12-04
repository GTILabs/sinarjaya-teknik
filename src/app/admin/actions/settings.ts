"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { hasDatabase, sql } from "@/lib/db";
import { defaultSettings, type BusinessSettings } from "@/lib/settings";

export type SettingsFormState = { ok?: boolean; error?: string };

export async function saveSettings(
  _prev: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await requireAdmin();
  if (!hasDatabase()) return { error: "Database belum terhubung (DATABASE_URL)." };

  const zoom = Number(formData.get("mapZoom"));
  const value: BusinessSettings = {
    address: String(formData.get("address") ?? "").trim().slice(0, 300),
    hours: String(formData.get("hours") ?? "").trim().slice(0, 500),
    mapQuery: String(formData.get("mapQuery") ?? "").trim().slice(0, 200) || defaultSettings.mapQuery,
    mapZoom: Number.isFinite(zoom) ? Math.min(18, Math.max(10, Math.round(zoom))) : defaultSettings.mapZoom,
  };

  await sql()`
    insert into settings (key, value) values ('business', ${JSON.stringify(value)}::jsonb)
    on conflict (key) do update set value = excluded.value, updated_at = now()`;

  updateTag(TAGS.settings);
  return { ok: true };
}
