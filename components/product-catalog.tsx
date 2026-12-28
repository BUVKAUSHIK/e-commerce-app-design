"use client"

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { brands, categories, fullName, products, type Category, type Product } from "@/lib/products"
import { cn } from "@/lib/utils"

const priceRanges = [
  { id: "under-150", label: "Under $150", min: 0, max: 150 },
  { id: "150-500", label: "$150 to $500", min: 150, max: 500 },
  { id: "500-1000", label: "$500 to $1,000", min: 500, max: 1000 },
  { id: "over-1000", label: "$1,000 and up", min: 1000, max: Infinity },
]

const sortOptions = [
  { id: "category", label: "Category" },
  { id: "price-low", label: "Price: low to high" },
  { id: "price-high", label: "Price: high to low" },
  { id: "brand", label: "Brand: A to Z" },
]

const inRange = (product: Product, id: string) => {
  const range = priceRanges.find((item) => item.id === id)
  return !!range && product.price >= range.min && product.price < range.max
}

function matchesSearch(product: Product, query: string) {
  const text = [
    fullName(product),
    product.model,
    product.category,
    product.description,
    ...product.specs,
    ...product.specGroups.flatMap((group) => group.rows.map(([, value]) => value)),
  ]
    .join(" ")
    .toLowerCase()
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word))
}

const chipClass = (selected: boolean) =>
  cn(
    "min-h-10 rounded-full border px-4 text-sm transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40",
    selected
      ? "border-accent bg-accent text-accent-foreground font-medium"
      : "border-border bg-card hover:border-muted-foreground",
  )

export function ProductCatalog() {
  const [category, setCategory] = useState<Category | null>(null)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState("category")
  const [ready, setReady] = useState(false)

  const lastWritten = useRef<string | null>(null)

  const readAddress = useCallback(() => {
    const params = new URLSearchParams(window.location.search)
    // Skip our own updates, so typing is never overwritten by an older address.
    if (params.toString() === lastWritten.current) return
    setCategory(categories.find((item) => item === params.get("category")) ?? null)
    setSelectedBrands(params.getAll("brand").filter((item) => brands.includes(item)))
    setSelectedPrices(params.getAll("price").filter((item) => priceRanges.some((range) => range.id === item)))
    setQuery(params.get("q") ?? "")
    setSort(sortOptions.find((item) => item.id === params.get("sort"))?.id ?? "category")
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    // Start from the current address so campaign tags such as utm_source are kept.
    const params = new URLSearchParams(window.location.search)
    for (const key of ["category", "brand", "price", "q", "sort"]) params.delete(key)
    if (category) params.set("category", category)
    selectedBrands.forEach((item) => params.append("brand", item))
    selectedPrices.forEach((item) => params.append("price", item))
    if (query.trim()) params.set("q", query.trim())
    if (sort !== "category") params.set("sort", sort)
    const search = params.toString()
    lastWritten.current = search
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`)
  }, [ready, category, selectedBrands, selectedPrices, query, sort])

  const inCategory = useMemo(() => products.filter((product) => !category || product.category === category), [category])

  const visible = useMemo(() => {
    const matches = inCategory.filter(
      (product) =>
        (selectedBrands.length === 0 || selectedBrands.includes(product.brand)) &&
        (selectedPrices.length === 0 || selectedPrices.some((id) => inRange(product, id))) &&
        (!query.trim() || matchesSearch(product, query.trim())),
    )
    if (sort === "price-low") matches.sort((a, b) => a.price - b.price)
    if (sort === "price-high") matches.sort((a, b) => b.price - a.price)
    if (sort === "brand") matches.sort((a, b) => fullName(a).localeCompare(fullName(b)))
    return matches
  }, [inCategory, selectedBrands, selectedPrices, query, sort])

  const toggle = (list: string[], item: string) =>
    list.includes(item) ? list.filter((other) => other !== item) : [...list, item]

  const clearAll = () => {
    setCategory(null)
    setSelectedBrands([])
    setSelectedPrices([])
    setQuery("")
  }

  const applied = [
    ...(category ? [{ label: category, remove: () => setCategory(null) }] : []),
    ...selectedBrands.map((item) => ({
      label: item,
      remove: () => setSelectedBrands((list) => toggle(list, item)),
    })),
    ...selectedPrices.map((item) => ({
      label: priceRanges.find((range) => range.id === item)!.label,
      remove: () => setSelectedPrices((list) => toggle(list, item)),
    })),
    ...(query.trim() ? [{ label: `"${query.trim()}"`, remove: () => setQuery("") }] : []),
  ]

  const filters = (
    <div className="space-y-7">
      <FilterGroup
        title="Brand"
        options={brands.map((item) => ({
          id: item,
          label: item,
          count: inCategory.filter((product) => product.brand === item).length,
        }))}
        selected={selectedBrands}
        onToggle={(item) => setSelectedBrands((list) => toggle(list, item))}
      />
      <FilterGroup
        title="Price"
        options={priceRanges.map((range) => ({
          id: range.id,
          label: range.label,
          count: inCategory.filter((product) => inRange(product, range.id)).length,
        }))}
        selected={selectedPrices}
        onToggle={(item) => setSelectedPrices((list) => toggle(list, item))}
      />
    </div>
  )

  return (
    <section id="catalog" aria-labelledby="catalog-title" className="px-6 lg:px-10 py-10">
      <Suspense>
        <AddressWatcher onChange={readAddress} />
      </Suspense>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
          <h2 id="catalog-title" className="text-2xl font-bold">
            Shop all products
          </h2>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="catalog-search"
              type="search"
              aria-label="Search products"
              placeholder="Search by name, brand or spec"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-11 pl-9"
            />
          </div>
        </div>

        <div role="group" aria-label="Category" className="flex flex-wrap gap-2 mb-6">
          <button type="button" aria-pressed={!category} className={chipClass(!category)} onClick={() => setCategory(null)}>
            All {products.length}
          </button>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={chipClass(category === item)}
              onClick={() => setCategory(item)}
            >
              {item} {products.filter((product) => product.category === item).length}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
          <details className="lg:hidden rounded-lg border border-border bg-card px-4">
            <summary className="flex min-h-12 cursor-pointer items-center font-medium">Filter by brand and price</summary>
            <div className="pb-4">{filters}</div>
          </details>
          <aside aria-label="Filters" className="hidden lg:block">
            {filters}
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-sm text-muted-foreground" role="status">
                {visible.length === 1 ? "1 product" : `${visible.length} products`}
              </p>
              <label className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Sort by</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-10 rounded-md border border-border bg-card px-3 outline-none [color-scheme:dark] focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {applied.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {applied.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.remove}
                    aria-label={`Remove filter ${item.label}`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-secondary px-3 text-sm hover:bg-muted"
                  >
                    {item.label}
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ))}
                <button type="button" onClick={clearAll} className="min-h-9 px-2 text-sm text-accent underline-offset-4 hover:underline">
                  Clear all
                </button>
              </div>
            )}

            {visible.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {visible.map((product, index) => (
                  <ProductCard key={product.id} product={product} eager={index < 3} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
                <p className="font-semibold">No products match these filters</p>
                <p className="text-sm text-muted-foreground mt-1 mb-5">Remove a filter, or start again with every product.</p>
                <Button onClick={clearAll}>Show all products</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Kept apart in its own Suspense boundary, so the page's HTML still includes every product. */
function AddressWatcher({ onChange }: { onChange: () => void }) {
  const searchParams = useSearchParams()
  useEffect(onChange, [searchParams, onChange])
  return null
}

interface FilterGroupProps {
  title: string
  options: { id: string; label: string; count: number }[]
  selected: string[]
  onToggle: (id: string) => void
}

function FilterGroup({ title, options, selected, onToggle }: FilterGroupProps) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold mb-1">{title}</legend>
      {options
        .filter((option) => option.count > 0 || selected.includes(option.id))
        .map((option) => (
          <label key={option.id} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(option.id)}
              onChange={() => onToggle(option.id)}
              className="h-4 w-4 accent-accent [color-scheme:dark]"
            />
            <span className="flex-1">{option.label}</span>
            <span className="text-muted-foreground tabular-nums">{option.count}</span>
          </label>
        ))}
    </fieldset>
  )
}
