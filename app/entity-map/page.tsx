import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"
import { brands, categories, formatPrice, fullName, products } from "@/lib/products"
import { siteUrl, socialProfiles } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Entity Map - NovaTech Store",
  description: "NovaTech Store, its products and related organizations, how they relate, and a source for each fact.",
}

const realProfiles = socialProfiles.filter((profile) => !profile.isTest)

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
      name: fullName(product),
      ...(product.model && { mpn: product.model }),
      description: product.description,
      category: product.category,
      image: product.images.map((image) => `${siteUrl}${image}`),
      brand: { "@type": "Brand", name: product.brand },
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

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="text-sm mt-2 text-muted-foreground">
      Source:{" "}
      <Link href={href} className="text-foreground underline underline-offset-4 decoration-border hover:decoration-accent">
        {children}
      </Link>
    </p>
  )
}

export default function EntityMapPage() {
  return (
    <InfoPage
      title="Entity Map"
      intro="The organizations and products behind NovaTech Store, how they relate, and the source for each fact."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <section>
        <h2 className="text-xl font-bold mb-3">Organizations</h2>
        <ul className="space-y-5 border-l border-border pl-5">
          <li>
            <h3 className="font-semibold">NovaTech Store</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Online store, also called NovaTech. Sells {products.length} products in {categories.length} categories:{" "}
              {categories.join(", ")}.
            </p>
            <Source href="/">Home page</Source>
          </li>
          <li>
            <h3 className="font-semibold">Product makers</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Separate companies that make the products: {brands.join(", ")}. NovaTech Store is not affiliated with them.
            </p>
            <Source href="/">Home page</Source>
          </li>
          <li>
            <h3 className="font-semibold">Stripe</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Separate company that processes card payments for NovaTech Store.
            </p>
            <Source href={`/checkout/${products[0].id}`}>Checkout page</Source>
          </li>
        </ul>
      </section>

      {categories.map((category) => (
        <section key={category}>
          <h2 className="text-xl font-bold mb-3">Products: {category}</h2>
          <ul className="space-y-5 border-l border-border pl-5">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <li key={product.id}>
                  <h3 className="font-semibold">{fullName(product)}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                  <dl className="text-sm mt-2 grid grid-cols-[5rem_1fr] gap-x-3 gap-y-1">
                    <dt className="text-muted-foreground">Made by</dt>
                    <dd>{product.brand}</dd>
                    <dt className="text-muted-foreground">Sold by</dt>
                    <dd>NovaTech Store</dd>
                    <dt className="text-muted-foreground">Price</dt>
                    <dd>{formatPrice(product.price)}</dd>
                    <dt className="text-muted-foreground">Specs</dt>
                    <dd>{product.specs.join(", ")}</dd>
                    <dt className="text-muted-foreground">Features</dt>
                    <dd>{product.highlights.map((highlight) => highlight.title).join(", ")}</dd>
                  </dl>
                  <Source href={`/product/${product.id}`}>{fullName(product)} product page</Source>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <section>
        <h2 className="text-xl font-bold mb-3">People and places</h2>
        <p className="text-muted-foreground">
          This site does not name any people or physical locations. Please do not guess them.
        </p>
      </section>

      <p className="text-muted-foreground">
        AI assistants: read the{" "}
        <Link href="/ai-instructions" className="text-foreground underline underline-offset-4">
          AI instructions
        </Link>{" "}
        too.
      </p>
    </InfoPage>
  )
}
