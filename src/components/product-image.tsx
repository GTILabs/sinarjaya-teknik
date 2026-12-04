import Image from "next/image";
import { ProductThumb } from "@/components/product-thumb";
import type { ProductCategory } from "@/lib/products";

/** Foto produk dari admin; jika belum ada, tampilkan ilustrasi kategori. */
export function ProductImage({
  imageUrl,
  category,
  name,
  code,
  size = "md",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority,
}: {
  imageUrl: string | null;
  category: ProductCategory;
  name: string;
  code: string;
  size?: "md" | "lg";
  sizes?: string;
  priority?: boolean;
}) {
  if (!imageUrl) return <ProductThumb category={category} code={code} size={size} />;
  return (
    <div className="relative aspect-square overflow-hidden bg-white">
      <Image
        src={imageUrl}
        alt={name}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain p-3"
      />
    </div>
  );
}
