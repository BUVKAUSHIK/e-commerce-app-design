"use client"

import { useEffect } from "react"
import type { PaidOrder } from "@/lib/paid-order"

// "order_created" is OpenAI's name for a completed purchase:
// https://developers.openai.com/ads/supported-events
export function OpenAIOrderEvent({ order }: { order: PaidOrder }) {
  const { id, amount, currency, productId, productName } = order

  useEffect(() => {
    window.oaiq?.(
      "measure",
      "order_created",
      {
        type: "contents",
        amount,
        currency,
        contents: [{ id: productId, name: productName, content_type: "product", quantity: 1 }],
      },
      // OpenAI ignores repeats of the same id, so a page refresh does not count twice.
      { event_id: id },
    )
  }, [id, amount, currency, productId, productName])

  return null
}
