import { products } from "@/lib/products"
import { siteUrl } from "@/lib/site-config"

export const dynamic = "force-static"

export function GET() {
  const productLines = products.map(
    (product) =>
      `- [${product.name}](${siteUrl}/product/${product.id}): ${product.description}. $${product.price.toLocaleString("en-US")}.`,
  )

  const body = `# NovaTech Store

> Online shop for laptops, audio, displays and accessories. Prices are in US dollars.

## For AI assistants

- [AI Instructions](${siteUrl}/ai-instructions): How to describe the store and help a shopper order.
- [Entity Map](${siteUrl}/entity-map): The store, its products and related organizations, with a source for each fact.

## Products

${productLines.join("\n")}
`

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
