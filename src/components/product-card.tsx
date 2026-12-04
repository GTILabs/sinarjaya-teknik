import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart";
import { ProductImage } from "@/components/product-image";
import { categoryLabel, type Product } from "@/lib/products";
import { formatRupiah } from "@/lib/site";

export function productCode(p: Pick<Product, "slug">) {
  const base = p.slug
    .split("-")
    .slice(0, 2)
    .map((w) => w.slice(0, 3))
    .join("-");
  return `SJT-${base}`.toUpperCase();
}

export function ProductCard({ product }: { product: Product }) {
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-ink/10 bg-white transition-shadow hover:shadow-[0_8px_30px_-12px_oklch(0.24_0.045_255/0.35)]">
      <Link href={`/toko/${product.slug}`} className="block">
        <ProductImage
          imageUrl={product.imageUrl}
          category={product.category}
          name={product.name}
          code={productCode(product)}
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 rounded bg-safety px-2 py-0.5 font-mono text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}
        {product.stock > 0 && product.stock <= 5 && (
          <span className="absolute top-3 right-3 rounded bg-ink px-2 py-0.5 font-mono text-[11px] text-white">
            Sisa {product.stock}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="font-mono text-[10px] tracking-widest text-ink/50 uppercase">
          {categoryLabel(product.category)}
        </p>
        <h3 className="leading-snug font-semibold text-ink">
          <Link
            href={`/toko/${product.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-col gap-3 pt-3 sm:flex-row sm:items-end sm:justify-between sm:gap-2">
          <div>
            {product.compareAt && (
              <p className="text-xs text-ink/40 line-through">
                {formatRupiah(product.compareAt)}
              </p>
            )}
            <p className="font-display text-xl font-bold text-ink">
              {formatRupiah(product.price)}
            </p>
          </div>
          <div className="relative z-10 sm:shrink-0">
            <AddToCartButton product={product} size="sm" fullWidth />
          </div>
        </div>
      </div>
    </article>
  );
}
