"use client";

/* eslint-disable @next/next/no-img-element -- pratinjau foto lokal (blob URL) */
import { startTransition, useActionState, useState } from "react";
import { Button } from "@heroui/react";
import { ImagePlus, Save, Trash2 } from "lucide-react";
import { deleteProduct, saveProduct, type FormState } from "@/app/admin/actions/products";
import { SelectInput, TextArea, TextInput } from "@/components/form-field";
import { categories, type AdminProduct } from "@/lib/products";

export function ProductForm({ product }: { product?: AdminProduct }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProduct, {});
  const [preview, setPreview] = useState<string | null>(null);
  const fe = state.fieldErrors ?? {};
  const currentImage = preview ?? product?.imageUrl ?? null;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Panggil action manual agar isian form tidak di-reset saat ada error validasi.
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old);
      return file ? URL.createObjectURL(file) : null;
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]" noValidate>
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="space-y-5 rounded-lg bg-white p-6 ring-1 ring-ink/10">
        <TextInput
          label="Nama produk"
          name="name"
          required
          defaultValue={product?.name}
          error={fe.name}
          placeholder="mis. Thermostat Kulkas 1 Pintu"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectInput
            label="Kategori"
            name="category"
            defaultValue={product?.category ?? ""}
            error={fe.category}
            required
          >
            <option value="" disabled>
              Pilih kategori…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </SelectInput>
          <TextInput
            label="Slug URL (opsional)"
            name="slug"
            defaultValue={product?.slug}
            error={fe.slug}
            hint="Kosongkan agar dibuat otomatis dari nama."
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <TextInput
            label="Harga jual (Rp)"
            name="price"
            inputMode="numeric"
            required
            defaultValue={product?.price}
            error={fe.price}
          />
          <TextInput
            label="Harga coret (Rp)"
            name="compareAt"
            inputMode="numeric"
            defaultValue={product?.compareAt ?? ""}
            error={fe.compareAt}
            hint="Opsional, untuk diskon."
          />
          <div className="grid grid-cols-[1fr_90px] gap-3">
            <TextInput
              label="Stok"
              name="stock"
              inputMode="numeric"
              defaultValue={product?.stock ?? 0}
            />
            <TextInput label="Satuan" name="unit" defaultValue={product?.unit ?? "pcs"} />
          </div>
        </div>
        <TextInput
          label="Kompatibel dengan"
          name="compatible"
          defaultValue={product?.compatible}
          placeholder="mis. Sharp, Polytron, LG (1 pintu)"
        />
        <TextArea
          label="Deskripsi"
          name="description"
          rows={5}
          defaultValue={product?.description}
        />
      </div>

      <div className="space-y-5">
        <div className="rounded-lg bg-white p-6 ring-1 ring-ink/10">
          <p className="text-sm font-medium text-ink">Foto produk</p>
          <div className="mt-3 grid aspect-square place-items-center overflow-hidden rounded-md bg-frost ring-1 ring-ink/10">
            {currentImage ? (
              <img src={currentImage} alt="" className="size-full object-contain p-2" />
            ) : (
              <ImagePlus className="size-10 text-ink/30" strokeWidth={1.5} aria-hidden />
            )}
          </div>
          <label className="mt-3 block">
            <span className="sr-only">Pilih foto</span>
            <input
              type="file"
              name="image"
              accept="image/jpeg,image/png,image/webp"
              onChange={onPickImage}
              className="block w-full text-sm text-ink/70 file:mr-3 file:rounded-md file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
            />
          </label>
          <p className="mt-1 text-xs text-ink/65">JPG/PNG/WEBP, maks. 3 MB. Latar putih terlihat paling rapi.</p>
          {fe.image && <p className="mt-1 text-xs font-medium text-danger">{fe.image}</p>}
          {product?.imageUrl && (
            <label className="mt-3 flex items-center gap-2 text-sm text-ink/70">
              <input type="checkbox" name="removeImage" className="accent-[var(--color-safety)]" />
              Hapus foto saat ini
            </label>
          )}
        </div>

        <div className="space-y-3 rounded-lg bg-white p-6 ring-1 ring-ink/10">
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="active"
              defaultChecked={product?.active ?? true}
              className="mt-0.5 accent-[var(--color-safety)]"
            />
            <span>
              <span className="font-medium text-ink">Tampilkan di toko</span>
              <span className="block text-xs text-ink/65">Matikan untuk menyembunyikan sementara.</span>
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={product?.featured ?? false}
              className="mt-0.5 accent-[var(--color-safety)]"
            />
            <span>
              <span className="font-medium text-ink">Produk unggulan</span>
              <span className="block text-xs text-ink/65">Tampil di beranda & urutan teratas.</span>
            </span>
          </label>
        </div>

        {state.error && (
          <p role="alert" className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
            {state.error}
          </p>
        )}
        {Object.keys(fe).length > 0 && (
          <p role="alert" className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
            Periksa kembali isian yang ditandai merah.
          </p>
        )}
        <Button type="submit" variant="primary" size="lg" fullWidth isPending={pending}>
          <Save className="size-4" aria-hidden />
          {product ? "Simpan perubahan" : "Simpan produk"}
        </Button>
      </div>
    </form>
  );
}

export function DeleteProductButton({ id }: { id: number }) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <Button variant="danger-soft" size="sm" onPress={() => setConfirming(true)}>
        <Trash2 className="size-4" aria-hidden /> Hapus produk
      </Button>
    );
  }
  return (
    <form action={deleteProduct} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <span className="text-sm text-ink/70">Hapus permanen?</span>
      <Button type="submit" variant="danger" size="sm">
        Ya, hapus
      </Button>
      <Button variant="ghost" size="sm" onPress={() => setConfirming(false)}>
        Batal
      </Button>
    </form>
  );
}
