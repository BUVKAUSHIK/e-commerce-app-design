import "server-only"
import Stripe from "stripe"
import { fullName, products } from "@/lib/products"

export interface PaidOrder {
  id: string
  /** In the currency's smallest unit, such as cents. */
  amount: number
  currency: string
  productId: string
  productName: string
}

/** Looks the order up in Stripe, so a visit to /success alone never counts as a sale. */
export async function getPaidOrder(sessionId?: string): Promise<PaidOrder | null> {
  if (!sessionId?.startsWith("cs_") || !process.env.STRIPE_SECRET_KEY) {
    return null
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-01-28.clover",
      timeout: 5000,
      maxNetworkRetries: 0,
    })
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const product = products.find((item) => item.id === session.metadata?.productId)

    if (session.payment_status !== "paid" || !session.amount_total || !session.currency || !product) {
      return null
    }

    return {
      id: session.id,
      amount: session.amount_total,
      currency: session.currency.toUpperCase(),
      productId: product.id,
      productName: fullName(product),
    }
  } catch (error) {
    console.error("Could not look up the order for tracking:", error)
    return null
  }
}
