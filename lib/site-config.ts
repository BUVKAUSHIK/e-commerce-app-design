export interface SocialProfile {
  name: "Instagram" | "LinkedIn" | "YouTube" | "Facebook" | "X"
  url: string
}

/**
 * The store's own social profiles, shown in the home page footer.
 * A profile with an empty url is not shown. Only add accounts the store owns.
 */
const allSocialProfiles: SocialProfile[] = [
  { name: "Instagram", url: "" },
  { name: "LinkedIn", url: "" },
  { name: "YouTube", url: "" },
  { name: "Facebook", url: "" },
  { name: "X", url: "" },
]

export const socialProfiles = allSocialProfiles.filter((profile) => profile.url !== "")

/**
 * Pixel ID from OpenAI Ads Manager > Conversions. It is public, not a secret.
 * The tracking script is left out of the site while this is empty.
 */
export const openaiPixelId: string = ""
