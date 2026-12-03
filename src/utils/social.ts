import type { StarterSiteIdentitySettings } from "./site-identity"

export interface SocialLink {
  platform: string
  label: string
  url: string
  /** Opens in a new tab (off-site profiles); false for the site's own RSS feed */
  external: boolean
}

const SOCIAL_CONFIG: Record<string, { label: string; baseUrl: string }> = {
  github: { label: "GitHub", baseUrl: "https://github.com" },
  twitter: { label: "X (Twitter)", baseUrl: "https://x.com" },
  facebook: { label: "Facebook", baseUrl: "https://facebook.com" },
  instagram: { label: "Instagram", baseUrl: "https://instagram.com" },
  linkedin: { label: "LinkedIn", baseUrl: "https://linkedin.com/in" },
  youtube: { label: "YouTube", baseUrl: "https://youtube.com/@" },
}

const RSS_LINK: SocialLink = { platform: "rss", label: "RSS", url: "/rss.xml", external: false }

/** Turns the site settings' social handles (or full URLs) into absolute links, RSS feed last. */
export function resolveSocialLinks(social: StarterSiteIdentitySettings["social"]): SocialLink[] {
  const profiles = Object.entries(social ?? {})
    .filter(([, value]) => typeof value === "string" && value.trim().length > 0)
    .map(([platform, value]): SocialLink => {
      const raw = (value as string).trim()
      const config = SOCIAL_CONFIG[platform]

      let url = raw
      if (!raw.startsWith("http://") && !raw.startsWith("https://")) {
        const handle = raw.replace(/^@/, "")
        const base = config?.baseUrl ?? "https://"
        url = base.endsWith("/") || base.endsWith("@") ? `${base}${handle}` : `${base}/${handle}`
      }

      return { platform, label: config?.label ?? platform, url, external: true }
    })

  return [...profiles, RSS_LINK]
}
