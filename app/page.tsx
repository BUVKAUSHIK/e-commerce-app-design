import Link from "next/link"
import { ShoppingBag, Search, ShieldCheck, RotateCcw, Headphones } from "lucide-react"
import { HeroSection } from "@/components/hero-section"
import { ProductCatalog } from "@/components/product-catalog"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-border bg-card/50 backdrop-blur-sm flex-shrink-0">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-accent" />
          <div>
            <div className="font-bold text-xl">NovaTech</div>
            <div className="text-xs text-muted-foreground">Premium Tech Store</div>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <a href="#catalog-search" aria-label="Search products" className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Search className="h-5 w-5" />
          </a>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main id="main-scroll" className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <HeroSection />

        {/* Trust Band */}
        <section className="px-6 lg:px-10 pt-6 pb-4 border-b border-border/60 bg-card/20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <div>
                <div className="text-sm font-semibold">Secure Payments</div>
                <div className="text-xs text-muted-foreground">Encrypted checkout with Stripe protection</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <RotateCcw className="h-5 w-5 text-accent" />
              <div>
                <div className="text-sm font-semibold">30-Day Returns</div>
                <div className="text-xs text-muted-foreground">Hassle-free returns on eligible products</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <Headphones className="h-5 w-5 text-accent" />
              <div>
                <div className="text-sm font-semibold">Expert Support</div>
                <div className="text-xs text-muted-foreground">Fast response from our product specialists</div>
              </div>
            </div>
          </div>
        </section>

        <ProductCatalog />

        <SiteFooter />
      </main>
    </div>
  )
}
