import Link from "next/link"
import { Facebook, Instagram, Linkedin, Music2, Pin, Twitter, Youtube } from "lucide-react"
import { catalogChecked } from "@/lib/products"
import { socialProfiles } from "@/lib/site-config"

const socialIcons = {
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
  Facebook,
  X: Twitter,
  TikTok: Music2,
  Pinterest: Pin,
}

const linkClass =
  "inline-flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/50 px-6 lg:px-10 py-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="font-bold">NovaTech</div>
          <div className="text-xs text-muted-foreground mt-1">Premium Tech Store</div>
        </div>

        {socialProfiles.length > 0 && (
          <nav aria-label="NovaTech on social media">
            <h2 className="text-sm font-semibold mb-1">Follow us</h2>
            <ul className="flex flex-wrap gap-x-6">
              {socialProfiles.map(({ name, url }) => {
                const Icon = socialIcons[name]
                return (
                  <li key={name}>
                    <a href={url} target="_blank" rel="me noopener" className={linkClass}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {name}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}

        <nav aria-label="Store information">
          <h2 className="text-sm font-semibold mb-1">Store information</h2>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/ai-instructions" className={linkClass}>
                AI Instructions
              </Link>
            </li>
            <li>
              <Link href="/entity-map" className={linkClass}>
                Entity Map
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="max-w-7xl mx-auto mt-6 text-xs text-muted-foreground">
        Product names, logos and photos belong to their makers. NovaTech Store is not affiliated with them. Prices and
        specifications come from the makers&rsquo; own pages, checked {catalogChecked}, and can change.
      </p>
    </footer>
  )
}
