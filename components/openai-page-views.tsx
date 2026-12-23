"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void
  }
}

// The pixel does not record page views by itself, so send one per route.
export function OpenAIPageViews() {
  const pathname = usePathname()

  useEffect(() => {
    window.oaiq?.("measure", "page_viewed", {
      type: "contents",
      contents: [{ id: pathname, content_type: "page" }],
    })
  }, [pathname])

  return null
}
