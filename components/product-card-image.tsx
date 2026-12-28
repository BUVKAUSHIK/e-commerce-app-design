"use client"

import { useState } from "react"
import Image from "next/image"

interface ProductCardImageProps {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

export function ProductCardImage({ src, alt, className, eager }: ProductCardImageProps) {
  const [failed, setFailed] = useState(false)

  return (
    <Image
      src={failed ? "/placeholder.svg" : src}
      alt={alt}
      fill
      loading={eager ? "eager" : "lazy"}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
