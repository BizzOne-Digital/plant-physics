import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldAlert } from "lucide-react";
import { getAllProductSlugs, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { ProductCard } from "@/components/products/ProductCard";
import { StockBadge } from "@/components/products/StockBadge";
import { categoryLabel } from "@/config/store";
import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/utils";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

const PLACEHOLDER = "__no-products";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  // Cache Components requires at least one param; the placeholder resolves to 404.
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Product not found", robots: { index: false } };
  return {
    title: p.name,
    description: p.description.slice(0, 155),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description: p.description.slice(0, 155), images: p.images.slice(0, 1) },
    robots: p.isDemo ? { index: false } : undefined,
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductDetailSkeleton() {
  return (
    <section className="bg-ivory py-16" role="status" aria-label="Loading product">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div className="skeleton aspect-square" />
        <div className="space-y-4"><div className="skeleton h-4 w-32" /><div className="skeleton h-12 w-3/4" /><div className="skeleton h-8 w-40" /><div className="skeleton h-28" /><div className="skeleton h-12" /></div>
      </div>
    </section>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = slug === PLACEHOLDER ? null : await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ];

  return (
    <>
      <section className="bg-ivory py-10 lg:py-16">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                  {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-brand-red">{c.name}</Link> : <span aria-current="page" className="font-semibold text-ink">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ProductGallery images={product.images} name={product.name} />
            <div>
              {product.isDemo && (
                <p className="mb-5 flex items-start gap-3 rounded-xl border border-gold bg-gold/15 p-4 text-sm font-medium">
                  <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden /> Development demo product — not for sale. Real products will be added once approved by the client.
                </p>
              )}
              <p className="eyebrow">{categoryLabel(product.category)}</p>
              <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight lg:text-5xl">{product.name}</h1>
              <div className="mt-5 flex items-center gap-4">
                {product.comingSoon ? (
                  <span className="rounded-full bg-gold px-4 py-1.5 text-sm font-bold tracking-wider uppercase">Coming Soon</span>
                ) : (
                  <>
                    <span className="font-display text-3xl font-extrabold">{formatMoney(product.priceInMinorUnits, product.currency)}</span>
                    <StockBadge stock={product.stock} />
                  </>
                )}
              </div>
              <p className="mt-6 text-[17px] leading-relaxed text-ink/80">{product.description}</p>
              {product.comingSoon ? (
                <div className="mt-8 rounded-2xl border border-gold/50 bg-white p-6">
                  <p className="font-display text-lg font-bold">This product is launching soon.</p>
                  <p className="mt-2 text-sm text-muted">Pricing, packaging and full product details will be available at launch. Join our newsletter or contact us to hear when it is ready.</p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Link href="/#newsletter" className="inline-flex h-12 flex-1 items-center justify-center rounded-lg bg-brand-red font-display font-bold text-white hover:bg-brand-red-dark">Get Notified</Link>
                    <Link href="/contact" className="inline-flex h-12 flex-1 items-center justify-center rounded-lg border border-ink/20 font-display font-bold hover:border-ink">Ask a Question</Link>
                  </div>
                </div>
              ) : (
                <ProductPurchase product={product} />
              )}
              <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
                {product.ingredients.length > 0 && (
                  <details className="group py-5" open>
                    <summary className="cursor-pointer font-display text-lg font-bold">Ingredients</summary>
                    <p className="mt-3 text-ink/80">{product.ingredients.join(", ")}</p>
                  </details>
                )}
                {product.directions && (
                  <details className="py-5">
                    <summary className="cursor-pointer font-display text-lg font-bold">Directions</summary>
                    <p className="mt-3 whitespace-pre-line text-ink/80">{product.directions}</p>
                  </details>
                )}
                {product.safetyInformation && (
                  <details className="py-5">
                    <summary className="cursor-pointer font-display text-lg font-bold">Safety Information</summary>
                    <p className="mt-3 whitespace-pre-line text-ink/80">{product.safetyInformation}</p>
                  </details>
                )}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted">{siteConfig.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-white py-16 lg:py-20" aria-labelledby="related-title">
          <div className="container-x">
            <h2 id="related-title" className="h-section">You May Also Like</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {!product.isDemo && !product.comingSoon && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.images.map((i) => (i.startsWith("http") ? i : `${siteConfig.url}${i}`)),
            brand: { "@type": "Brand", name: siteConfig.name },
            offers: {
              "@type": "Offer",
              price: (product.priceInMinorUnits / 100).toFixed(2),
              priceCurrency: product.currency.toUpperCase(),
              availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              url: `${siteConfig.url}/products/${product.slug}`,
            },
          }}
        />
      )}
    </>
  );
}
