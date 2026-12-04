"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { hasDatabase, sql } from "@/lib/db";

export type ServiceFormState = { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };

export async function saveService(
  _prev: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await requireAdmin();
  if (!hasDatabase()) return { error: "Database belum terhubung (DATABASE_URL)." };

  const slug = String(formData.get("slug") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const short = String(formData.get("short") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const feeRaw = String(formData.get("checkFee") ?? "").replace(/[^\d]/g, "");
  const problems = String(formData.get("problems") ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 20);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 3) fieldErrors.name = "Nama minimal 3 karakter.";
  if (feeRaw === "") fieldErrors.checkFee = "Biaya pengecekan wajib diisi (isi 0 jika gratis).";
  if (Object.keys(fieldErrors).length) return { fieldErrors };

  const rows = (await sql()`
    update services set
      name = ${name}, short = ${short}, description = ${description},
      problems = ${problems}, check_fee = ${Number(feeRaw)}, updated_at = now()
    where slug = ${slug}
    returning slug`) as unknown[];
  if (!rows.length) return { error: "Layanan tidak ditemukan." };

  updateTag(TAGS.services);
  return { ok: true };
}
