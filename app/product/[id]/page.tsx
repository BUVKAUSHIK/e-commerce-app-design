import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ExternalLink, RotateCcw, ShieldCheck, ShoppingBag, Truck } from "lucide-react"
import { ComparisonTable } from "@/components/comparison-table"
import { ProductImageGallery } from "@/components/product-image-gallery"
import { SiteFooter } from "@/components/site-footer"
import { TrackedBuyNowLink } from "@/components/tracked-buy-now-link"
import { catalogChecked, formatPrice, fullName, products } from "@/lib/products"
import { siteUrl } from "@/lib/site-config"
import { cn } from "@/lib/utils"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  if (!product) return {}
  return {
    title: `${fullName(product)} - NovaTech Store`,
    description: `${product.description}. ${formatPrice(product.price)}.`,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  const name = fullName(product)
  const url = `${siteUrl}/product/${product.id}`
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description: product.description,
    category: product.category,
    image: product.images.map((image) => `${siteUrl}${image}`),
    brand: { "@type": "Brand", name: product.brand },
    ...(product.model && { mpn: product.model }),
    offers: {
      "@type": "Offer",
      url,
      price: product.price,
      priceCurrency: "USD",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${siteUrl}/#store` },
    },
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      {/* Header */}
      <header className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-border bg-card/50 backdrop-blur-sm flex-shrink-0">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-accent" />
          <div>
            <div className="font-bold text-xl">NovaTech</div>
            <div className="text-xs text-muted-foreground">Premium Tech Store</div>
          </div>
        </Link>

        <Link href="/" aria-label="All products" className="p-2 hover:bg-secondary rounded-lg transition-colors">
          <ShoppingBag className="h-5 w-5" />
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto">
        <main className="max-w-6xl mx-auto px-6 lg:px-10 py-8 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">All products</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/?category=${product.category}`} className="hover:text-foreground">{product.category}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">{product.name}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10">
            <ProductImageGallery images={product.images} productName={name} mainFillsTile={product.photoFillsTile} />

            <div>
              <p className="text-muted-foreground">{product.brand}</p>
              <h1 className="text-3xl lg:text-4xl font-bold mt-1 mb-3 text-balance">{product.name}</h1>
              <p className="text-lg text-muted-foreground">{product.description}.</p>

              <ul className="flex flex-wrap gap-2 mt-5" aria-label="Key specifications">
                {product.specs.map((spec) => (
                  <li key={spec} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                    {spec}
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl border border-border bg-card p-5">
                <p className="text-4xl font-bold tabular-nums">{formatPrice(product.price)}</p>
                <p className="text-sm text-muted-foreground mt-1 mb-5">
                  Plus tax. {product.brand}&rsquo;s US price, checked {catalogChecked}.
                </p>
                <TrackedBuyNowLink
                  href={`/checkout/${product.id}`}
                  productId={product.id}
                  productName={name}
                  label="Buy Now"
                />
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-accent" aria-hidden="true" /> Free shipping
                  </li>
                  <li className="flex items-center gap-2">
                    <RotateCcw className="h-4 w-4 text-accent" aria-hidden="true" /> 30-day returns on eligible products
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" /> Secure card payment with Stripe
                  </li>
                </ul>
              </div>

              {product.colors.length > 0 && (
                <p className="mt-5 text-sm">
                  <span className="text-muted-foreground">Colors: </span>
                  {product.colors.join(", ")}
                </p>
              )}
            </div>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Why choose it</h2>
            <div className={cn("grid gap-x-10 gap-y-8 sm:grid-cols-2", product.highlights.length === 3 && "lg:grid-cols-3")}>
              {product.highlights.map((highlight) => (
                <div key={highlight.title} className="border-t border-border pt-5">
                  <h3 className="text-lg font-semibold">{highlight.title}</h3>
                  <p className="text-muted-foreground mt-2">{highlight.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 id="compare-title" className="text-2xl font-bold mb-6">Compare {product.category.toLowerCase()}</h2>
            <ComparisonTable product={product} />
          </section>

          <section className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Full specifications</h2>
            <div className="space-y-8">
              {product.specGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-semibold mb-2">{group.title}</h3>
                  <dl className="text-sm">
                    {group.rows.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 rounded px-3 py-2.5 odd:bg-card sm:grid-cols-[13rem_1fr]">
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              {product.inTheBox.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">In the box</h3>
                  <ul className="list-disc space-y-1.5 pl-8 text-sm">
                    {product.inTheBox.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              Sources, checked {catalogChecked}:{" "}
              {product.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && ", "}
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 decoration-border hover:decoration-accent"
                  >
                    {source.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </span>
              ))}
            </p>
          </section>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
