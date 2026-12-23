import type React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"

interface InfoPageProps {
  title: string
  intro: string
  children: React.ReactNode
}

export function InfoPage({ title, intro, children }: InfoPageProps) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex flex-col">
      <header className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-border bg-card/50 backdrop-blur-sm flex-shrink-0">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-accent" />
          <div>
            <div className="font-bold text-xl">NovaTech</div>
            <div className="text-xs text-muted-foreground">Premium Tech Store</div>
          </div>
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto">
        <main className="max-w-3xl mx-auto px-6 lg:px-10 py-8 pb-14">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
          <h1 className="text-3xl lg:text-4xl font-bold mb-3 text-balance">{title}</h1>
          <p className="text-lg text-muted-foreground mb-10">{intro}</p>
          <div className="space-y-10">{children}</div>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
