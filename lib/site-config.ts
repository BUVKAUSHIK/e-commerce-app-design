export interface SocialProfile {
  name: "Instagram" | "LinkedIn" | "YouTube" | "Facebook" | "X"
  url: string
  /** Placeholder, not a real account. Shown in the footer, left out of structured data. */
  isTest?: boolean
}

// TEST VALUE: too long to be a valid handle on these sites, so it cannot be anyone's account.
const testHandle = "novatech-store-test-link-not-a-real-account"

/**
 * The store's own social profiles, shown in the home page footer.
 * A profile with an empty url is not shown.
 * TODO: replace the test links with accounts the store owns and remove isTest.
 */
const allSocialProfiles: SocialProfile[] = [
  { name: "Instagram", url: `https://www.instagram.com/${testHandle}`, isTest: true },
  { name: "LinkedIn", url: "" },
  { name: "YouTube", url: `https://www.youtube.com/@${testHandle}`, isTest: true },
  { name: "Facebook", url: "" },
  { name: "X", url: `https://x.com/${testHandle}`, isTest: true },
]

export const socialProfiles = allSocialProfiles.filter((profile) => profile.url !== "")

/**
 * Pixel ID from OpenAI Ads Manager > Conversions. It is public, not a secret.
 * The tracking script is left out of the site while this is empty.
 */
export const openaiPixelId: string = "8LGsQNjTJUkhEVfVG2kN93"
