import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageCheck, ShieldCheck, Wrench } from "lucide-react";
import { AddToCartWithQty } from "@/components/add-to-cart";
import { BreadcrumbJsonLd, JsonLd } from "@/components/json-ld";
import { ProductCard, productCode } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { SectionHeading } from "@/components/section-heading";
import { getProduct, getProducts } from "@/lib/data";
import { categoryLabel } from "@/lib/products";
import { absoluteUrl, clampDescription, pageMetadata } from "@/lib/seo";
import { formatRupiah, site, waLink } from "@/lib/site";

export async function generateStaticParams() {
  const list = await getProducts();
  // Cache Components butuh minimal satu param; slug lain dirender saat diminta.
  return list.length ? list.map((p) => ({ slug: p.slug })) : [{ slug: "contoh" }];
}

export async function generateMetadata(props: PageProps<"/toko/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = await getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: clampDescription(
      `${product.name} — ${formatRupiah(product.price)}. ${product.description}`,
    ),
    path: `/toko/${product.slug}`,
    image: product.imageUrl,
    imageAlt: product.name,
  });
}

export default async function ProductPage(props: PageProps<"/toko/[slug]">) {
  const { slug } = await props.params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const related = (await getProducts())
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.imageUrl ? [product.imageUrl] : [absoluteUrl("/images/ss.jpg")],
    url: absoluteUrl(`/toko/${product.slug}`),
    brand: { "@type": "Brand", name: site.name },
    sku: productCode(product),
    category: categoryLabel(product.category),
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      price: product.price,
      url: absoluteUrl(`/toko/${product.slug}`),
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: site.name },
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", path: "/" },
          { name: "Toko", path: "/toko" },
          { name: product.name, path: `/toko/${product.slug}` },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-ink/50">
          <Link href="/toko" className="hover:text-ink">
            Toko
          </Link>{" "}
          / {categoryLabel(product.category)} / <span className="text-ink/80">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-lg ring-1 ring-ink/10">
            <ProductImage
              imageUrl={product.imageUrl}
              category={product.category}
              name={product.name}
              code={productCode(product)}
              size="lg"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>

          <div>
            <p className="eyebrow">{categoryLabel(product.category)}</p>
            <h1 className="mt-2 font-display text-5xl leading-[0.95] font-bold text-ink uppercase">
              {product.name}
            </h1>
            <div className="mt-5 flex items-end gap-3">
              <p className="font-display text-4xl font-bold text-ink">
                {formatRupiah(product.price)}
              </p>
              {product.compareAt && (
                <p className="pb-1 text-ink/40 line-through">{formatRupiah(product.compareAt)}</p>
              )}
              <p className="pb-1 text-sm text-ink/50">/ {product.unit}</p>
            </div>

            <p className="mt-2 font-mono text-xs text-ink/60">
              {product.stock > 0 ? (
                <>
                  Stok: <span className="font-semibold text-ink">{product.stock}</span>{" "}
                  {product.unit}
                </>
              ) : (
                <span className="text-danger">Stok habis</span>
              )}
            </p>

            <p className="mt-6 leading-relaxed text-ink/75">{product.description}</p>

            <dl className="mt-6 divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white text-sm">
              <div className="flex gap-4 p-4">
                <dt className="w-28 shrink-0 text-ink/50">Kompatibel</dt>
                <dd className="text-ink">{product.compatible}</dd>
              </div>
              <div className="flex gap-4 p-4">
                <dt className="w-28 shrink-0 text-ink/50">Kode</dt>
                <dd className="font-mono text-ink">{productCode(product)}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <AddToCartWithQty product={product} />
            </div>
            <a
              href={waLink(`Halo admin, saya ingin tanya ketersediaan ${product.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-ink underline decoration-safety decoration-2 underline-offset-4 hover:text-safety-deep"
            >
              Tanya dulu via WhatsApp
            </a>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: PackageCheck, t: "Barang dicek sebelum kirim" },
                { icon: Wrench, t: "Bisa sekalian dipasang" },
                { icon: ShieldCheck, t: "Garansi pemasangan" },
              ].map((x) => (
                <li key={x.t} className="flex items-center gap-2 text-xs text-ink/70">
                  <x.icon className="size-4 shrink-0 text-safety" aria-hidden />
                  {x.t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <SectionHeading eyebrow="Produk serupa" title="Mungkin Anda butuh" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
