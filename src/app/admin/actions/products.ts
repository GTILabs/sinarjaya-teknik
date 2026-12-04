"use server";

import { del, put } from "@vercel/blob";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { hasDatabase, sql } from "@/lib/db";
import { isCategory } from "@/lib/products";

export type FormState = { error?: string; fieldErrors?: Record<string, string> };

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function slugify(v: string) {
  return v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function int(v: FormDataEntryValue | null) {
  const s = String(v ?? "").replace(/[^\d]/g, "");
  return s === "" ? null : Number(s);
}

/** Hapus file foto lama di Blob (abaikan error agar simpan data tetap jalan). */
async function deleteBlob(url: string | null | undefined) {
  if (!url || !url.includes(".blob.vercel-storage.com") || !process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    await del(url);
  } catch {
    /* file sudah tidak ada */
  }
}

async function uploadImage(file: File, slug: string) {
  const ext = IMAGE_TYPES[file.type];
  const blob = await put(`produk/${slug}-${Date.now()}.${ext}`, file, {
    access: "public",
    contentType: file.type,
  });
  return blob.url;
}

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  if (!hasDatabase()) return { error: "Database belum terhubung (DATABASE_URL)." };

  const id = int(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || name);
  const category = String(formData.get("category") ?? "");
  const price = int(formData.get("price"));
  const compareAt = int(formData.get("compareAt"));
  const stock = int(formData.get("stock")) ?? 0;
  const unit = String(formData.get("unit") ?? "").trim() || "pcs";
  const description = String(formData.get("description") ?? "").trim();
  const compatible = String(formData.get("compatible") ?? "").trim();
  const featured = formData.get("featured") === "on";
  const active = formData.get("active") === "on";
  const removeImage = formData.get("removeImage") === "on";
  const image = formData.get("image");

  const fieldErrors: Record<string, string> = {};
  if (name.length < 3) fieldErrors.name = "Nama minimal 3 karakter.";
  if (!slug) fieldErrors.slug = "Slug tidak valid.";
  if (!isCategory(category)) fieldErrors.category = "Pilih kategori.";
  if (price === null) fieldErrors.price = "Harga wajib diisi.";
  if (compareAt !== null && price !== null && compareAt <= price)
    fieldErrors.compareAt = "Harga coret harus lebih besar dari harga jual (atau kosongkan).";
  const hasFile = image instanceof File && image.size > 0;
  if (hasFile) {
    if (!IMAGE_TYPES[image.type]) fieldErrors.image = "Format foto harus JPG, PNG, atau WEBP.";
    else if (image.size > MAX_IMAGE_BYTES) fieldErrors.image = "Ukuran foto maksimal 3 MB.";
    else if (!process.env.BLOB_READ_WRITE_TOKEN)
      fieldErrors.image = "Penyimpanan foto (Vercel Blob) belum dihubungkan.";
  }
  if (Object.keys(fieldErrors).length) return { fieldErrors };

  const db = sql();
  const dupe = (await db`select id from products where slug = ${slug} and id <> ${id ?? 0}`) as unknown[];
  if (dupe.length) return { fieldErrors: { slug: "Slug sudah dipakai produk lain." } };

  let imageUrl: string | null | undefined; // undefined = tidak berubah
  if (hasFile) {
    try {
      imageUrl = await uploadImage(image, slug);
    } catch {
      return { fieldErrors: { image: "Upload foto gagal, coba lagi." } };
    }
  } else if (removeImage) {
    imageUrl = null;
  }

  if (id) {
    const [old] = (await db`select image_url from products where id = ${id}`) as {
      image_url: string | null;
    }[];
    await db`
      update products set
        slug = ${slug}, name = ${name}, category = ${category}, price = ${price},
        compare_at = ${compareAt}, stock = ${stock}, unit = ${unit},
        description = ${description}, compatible = ${compatible},
        featured = ${featured}, active = ${active},
        image_url = case when ${imageUrl === undefined} then image_url else ${imageUrl ?? null} end,
        updated_at = now()
      where id = ${id}`;
    if (imageUrl !== undefined && old?.image_url !== imageUrl) await deleteBlob(old?.image_url);
  } else {
    await db`
      insert into products (slug, name, category, price, compare_at, stock, unit, description, compatible, featured, active, image_url)
      values (${slug}, ${name}, ${category}, ${price}, ${compareAt}, ${stock}, ${unit},
              ${description}, ${compatible}, ${featured}, ${active}, ${imageUrl ?? null})`;
  }

  updateTag(TAGS.products);
  redirect("/admin?status=tersimpan");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  if (!hasDatabase()) return;
  const id = int(formData.get("id"));
  if (!id) return;
  const [old] = (await sql()`delete from products where id = ${id} returning image_url`) as {
    image_url: string | null;
  }[];
  await deleteBlob(old?.image_url);
  updateTag(TAGS.products);
  redirect("/admin?status=terhapus");
}
