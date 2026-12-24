export const siteUrl = "https://v0-one-page-e-commerce-pi.vercel.app"

/** The one sentence that says what the store sells. Used everywhere the store is described. */
export const siteDescription =
  "NovaTech Store is an online shop for laptops, earbuds, monitors, keyboards and mice."

export interface SocialProfile {
  name: "Instagram" | "LinkedIn" | "YouTube" | "Facebook" | "X" | "TikTok" | "Pinterest"
  url: string
  /** Placeholder, not a real account. Shown in the footer, left out of structured data. */
  isTest?: boolean
}

// TEST VALUE, not a real account. These sites, except LinkedIn, do not allow handles in this form.
const testHandle = "novatech-store-test-link-not-a-real-account"

/**
 * The store's own social profiles, shown in the home page footer.
 * A profile with an empty url is not shown.
 * TODO: replace the test links with accounts the store owns and remove isTest.
 */
const allSocialProfiles: SocialProfile[] = [
  { name: "Instagram", url: `https://www.instagram.com/${testHandle}`, isTest: true },
  { name: "LinkedIn", url: `https://www.linkedin.com/company/${testHandle}`, isTest: true },
  { name: "YouTube", url: `https://www.youtube.com/@${testHandle}`, isTest: true },
  { name: "Facebook", url: `https://www.facebook.com/${testHandle}`, isTest: true },
  { name: "X", url: `https://x.com/${testHandle}`, isTest: true },
  { name: "TikTok", url: `https://www.tiktok.com/@${testHandle}`, isTest: true },
  { name: "Pinterest", url: `https://www.pinterest.com/${testHandle}`, isTest: true },
]

export const socialProfiles = allSocialProfiles.filter((profile) => profile.url !== "")

/**
 * Pixel ID from OpenAI Ads Manager > Conversions. It is public, not a secret.
 * The tracking script is left out of the site while this is empty.
 */
export const openaiPixelId: string = "8LGsQNjTJUkhEVfVG2kN93"
