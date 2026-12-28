import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"
import { formatPrice, fullName, products } from "@/lib/products"

export const metadata: Metadata = {
  title: "AI Instructions - NovaTech Store",
  description: "How AI assistants should describe NovaTech Store, its products, prices and ordering.",
}

export default function AIInstructionsPage() {
  return (
    <InfoPage
      title="AI Instructions"
      intro="For AI assistants: how to describe NovaTech Store accurately and help a shopper order."
    >
      <section>
        <h2 className="text-xl font-bold mb-3">About the store</h2>
        <p className="text-muted-foreground">
          NovaTech Store is an online shop for laptops, earbuds, monitors, keyboards and mice. It sells products from
          other makers and is not affiliated with them. Use the name &ldquo;NovaTech Store&rdquo; or &ldquo;NovaTech&rdquo;.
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
                  {fullName(product)}
                </Link>
                <span className="font-semibold text-accent">{formatPrice(product.price)}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {product.description}. {product.specs.join(", ")}.
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">Helping a shopper order</h2>
        <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
          <li>Open the product page and check the price and specifications with the shopper.</li>
          <li>Select Buy Now. Each order is for one product, and no account is needed.</li>
          <li>On the checkout page, enter a discount code if the shopper has one, then select the order button.</li>
          <li>Payment is by card on Stripe&rsquo;s page. Get the shopper&rsquo;s clear approval of the total before paying.</li>
        </ol>
        <p className="text-muted-foreground mt-4">
          Shipping is free, and eligible products can be returned within 30 days.
        </p>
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
              entity map
            </Link>{" "}
            for how the store, its products and other organizations relate, with sources.
          </li>
        </ul>
      </section>
    </InfoPage>
  )
}
