"use client"

import type React from "react"
import Link from "next/link"
import { trackClickedProduct } from "@/lib/analytics"

interface TrackedProductLinkProps {
  href: string
  productId: string
  productName: string
  className?: string
  children: React.ReactNode
}

export function TrackedProductLink({ href, productId, productName, className, children }: TrackedProductLinkProps) {
  return (
    <Link href={href} className={className} onClick={() => trackClickedProduct(productId, productName)}>
      {children}
    </Link>
  )
}
