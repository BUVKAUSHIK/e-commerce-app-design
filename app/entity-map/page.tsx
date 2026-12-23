import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"
import { products } from "@/lib/products"
import { socialProfiles } from "@/lib/site-config"

const siteUrl = "https://v0-one-page-e-commerce-pi.vercel.app"

export const metadata: Metadata = {
  title: "Store and Product Map - NovaTech Store",
  description: "NovaTech Store, its product categories and its products, and how they relate to each other.",
}

const realProfiles = socialProfiles.filter((profile) => !profile.isTest)
const categories = [...new Set(products.map((product) => product.category))]

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${siteUrl}/#store`,
      name: "NovaTech Store",
      alternateName: "NovaTech",
      url: siteUrl,
      ...(realProfiles.length > 0 && { sameAs: realProfiles.map((profile) => profile.url) }),
    },
    ...products.map((product) => ({
      "@type": "Product",
      "@id": `${siteUrl}/product/${product.id}#product`,
      name: product.name,
      description: product.description,
      category: product.category,
      image: product.images.map((image) => `${siteUrl}${image}`),
      brand: { "@type": "Brand", name: "NovaTech" },
      offers: {
        "@type": "Offer",
        url: `${siteUrl}/product/${product.id}`,
        price: product.price,
        priceCurrency: "USD",
        seller: { "@id": `${siteUrl}/#store` },
      },
    })),
  ],
}

export default function EntityMapPage() {
  return (
    <InfoPage
      title="Store and product map"
      intro="Everything NovaTech Store sells, grouped by category, with what each product is and where to find it."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <section>
        <h2 className="text-xl font-bold mb-3">NovaTech Store</h2>
        <p className="text-muted-foreground">
          Online store and brand. Sells {products.length} products in {categories.length} categories:{" "}
          {categories.join(", ")}.
        </p>
      </section>

      {categories.map((category) => (
        <section key={category}>
          <h2 className="text-xl font-bold mb-3">{category}</h2>
          <ul className="space-y-5 border-l border-border pl-5">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.id}`}
                    className="font-semibold underline underline-offset-4 decoration-border hover:decoration-accent"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                  <dl className="text-sm mt-2 grid grid-cols-[5rem_1fr] gap-x-3 gap-y-1">
                    <dt className="text-muted-foreground">Price</dt>
                    <dd>${product.price.toLocaleString("en-US")}</dd>
                    <dt className="text-muted-foreground">Specs</dt>
                    <dd>{product.specs.join(", ")}</dd>
                    <dt className="text-muted-foreground">Features</dt>
                    <dd>{product.features.join(", ")}</dd>
                  </dl>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <p className="text-muted-foreground">
        AI assistants: read the{" "}
        <Link href="/ai-instructions" className="text-foreground underline underline-offset-4">
          guide for AI assistants
        </Link>{" "}
        too.
      </p>
    </InfoPage>
  )
}
