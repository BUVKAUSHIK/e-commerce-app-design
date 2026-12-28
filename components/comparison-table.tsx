import { TrackedProductLink } from "@/components/tracked-product-link"
import { compareLabels, formatPrice, fullName, getSpec, products, type Product } from "@/lib/products"
import { cn } from "@/lib/utils"

/** The product next to the others in its category, one row per fact that helps choose. */
export function ComparisonTable({ product }: { product: Product }) {
  const items = [product, ...products.filter((item) => item.category === product.category && item.id !== product.id)]
  const cell = (item: Product) => cn("px-4 py-3 align-top", item.id === product.id && "bg-accent/5")

  return (
    <div className="overflow-x-auto rounded-xl border border-border" role="region" aria-labelledby="compare-title" tabIndex={0}>
      <table className="w-full min-w-[44rem] table-fixed text-sm text-left">
        <thead className="bg-card">
          <tr>
            <td className="w-32 px-4 py-3" />
            {items.map((item) => (
              <th key={item.id} scope="col" className={cn(cell(item), "font-normal")}>
                <span className="block text-muted-foreground">{item.id === product.id ? "This product" : item.brand}</span>
                {item.id === product.id ? (
                  <span className="font-semibold">{item.name}</span>
                ) : (
                  <TrackedProductLink
                    href={`/product/${item.id}`}
                    productId={item.id}
                    productName={fullName(item)}
                    className="font-semibold underline underline-offset-4 decoration-border hover:decoration-accent"
                  >
                    {item.name}
                  </TrackedProductLink>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-border">
            <th scope="row" className="px-4 py-3 font-normal text-muted-foreground">Price</th>
            {items.map((item) => (
              <td key={item.id} className={cn(cell(item), "font-semibold tabular-nums")}>{formatPrice(item.price)}</td>
            ))}
          </tr>
          {compareLabels[product.category].map((label) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className="px-4 py-3 align-top font-normal text-muted-foreground">{label}</th>
              {items.map((item) => (
                <td key={item.id} className={cell(item)}>
                  {getSpec(item, label) ?? <span className="text-muted-foreground">Not listed</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
