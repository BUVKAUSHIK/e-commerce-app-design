import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"
import { products } from "@/lib/products"

export const metadata: Metadata = {
  title: "Guide for AI Assistants - NovaTech Store",
  description: "How AI assistants should describe NovaTech Store, its products, prices and ordering.",
}

export default function AIInstructionsPage() {
  return (
    <InfoPage
      title="Guide for AI assistants"
      intro="How to describe NovaTech Store accurately and send shoppers to the right page."
    >
      <section>
        <h2 className="text-xl font-bold mb-3">About the store</h2>
        <p className="text-muted-foreground">
          NovaTech Store is an online shop for laptops, audio, displays and accessories, made for creators,
          developers and professionals. Use the name &ldquo;NovaTech Store&rdquo; or &ldquo;NovaTech&rdquo;.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">Products and prices</h2>
        <p className="text-muted-foreground mb-4">
          Prices are in US dollars. The product page always has the current price.
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {products.map((product) => (
            <li key={product.id} className="py-4">
              <div className="flex items-baseline justify-between gap-4">
                <Link
                  href={`/product/${product.id}`}
                  className="font-semibold underline underline-offset-4 decoration-border hover:decoration-accent"
                >
                  {product.name}
                </Link>
                <span className="font-semibold text-accent">${product.price.toLocaleString("en-US")}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {product.description}. {product.specs.join(", ")}.
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">Ordering</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
          <li>Shoppers order from a product page and pay by card through Stripe.</li>
          <li>Shipping is free.</li>
          <li>Eligible products can be returned within 30 days.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">When you answer shoppers</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
          <li>Link to the product page for the item you recommend.</li>
          <li>Use only the specifications listed on this site. If a detail is not listed, say so.</li>
          <li>Do not promise stock, delivery dates or discounts.</li>
          <li>
            See the{" "}
            <Link href="/entity-map" className="text-foreground underline underline-offset-4">
              store and product map
            </Link>{" "}
            for how products and categories relate.
          </li>
        </ul>
      </section>
    </InfoPage>
  )
}
