import type { Metadata } from "next"
import Link from "next/link"
import { InfoPage } from "@/components/info-page"
import { products } from "@/lib/products"
import { siteDescription } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "About NovaTech Store",
  description: siteDescription,
}

export default function AboutPage() {
  return (
    <InfoPage title="About NovaTech Store" intro={siteDescription}>
      <section>
        <h2 className="text-xl font-bold mb-3">What we sell</h2>
        <ul className="divide-y divide-border border-y border-border">
          {products.map((product) => (
            <li key={product.id} className="py-4">
              <Link
                href={`/product/${product.id}`}
                className="font-semibold underline underline-offset-4 decoration-border hover:decoration-accent"
              >
                {product.name}
              </Link>
              <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </InfoPage>
  )
}
