import { ProductCardImage } from "@/components/product-card-image"
import { TrackedProductLink } from "@/components/tracked-product-link"
import { formatPrice, fullName, type Product } from "@/lib/products"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  /** The first cards are visible right away, so their photos should not wait. */
  eager?: boolean
}

export function ProductCard({ product, eager }: ProductCardProps) {
  return (
    <article className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-accent/60 focus-within:border-accent transition-colors duration-300">
      <div className="aspect-[4/3] relative overflow-hidden bg-white">
        <ProductCardImage
          src={product.images[0] || "/placeholder.svg"}
          alt=""
          eager={eager}
          className={cn(
            product.photoFillsTile ? "object-cover" : "object-contain p-5",
            "group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none",
          )}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted-foreground">{product.brand}</p>
        <h3 className="font-bold text-lg leading-tight mt-0.5">
          <TrackedProductLink
            href={`/product/${product.id}`}
            productId={product.id}
            productName={fullName(product)}
            className="outline-none after:absolute after:inset-0"
          >
            {product.name}
          </TrackedProductLink>
        </h3>
        <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
        <ul className="flex flex-wrap gap-2 mt-4 mb-5" aria-label="Key specifications">
          {product.specs.map((spec) => (
            <li key={spec} className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full">
              {spec}
            </li>
          ))}
        </ul>
        <p className="mt-auto text-xl font-bold tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
