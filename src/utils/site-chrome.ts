import type { AstroGlobal } from "astro"
import { getMenuWithCacheHint, getSiteSettingsWithCacheHint } from "emdash"
import { resolveStarterSiteIdentity } from "./site-identity"

export type SocialPlatform =
  "github" | "linkedin" | "twitter" | "facebook" | "instagram" | "youtube"

export interface SocialLink {
  platform: SocialPlatform | string
  label: string
  url: string
}

export interface NavItem {
  label: string
  url: string
  target?: string
}

const socialConfig: Record<string, { label: string; baseUrl: string }> = {
  github: { label: "GitHub", baseUrl: "https://github.com" },
  twitter: { label: "X (Twitter)", baseUrl: "https://x.com" },
  facebook: { label: "Facebook", baseUrl: "https://facebook.com" },
  instagram: { label: "Instagram", baseUrl: "https://instagram.com" },
  linkedin: { label: "LinkedIn", baseUrl: "https://linkedin.com/in" },
  youtube: { label: "YouTube", baseUrl: "https://youtube.com/@" },
}

/** Turns site-settings handles (`tozydev`, `@tozydev`) or full URLs into links. */
export function resolveSocialLinks(social: Record<string, unknown> | undefined): SocialLink[] {
  return Object.entries(social ?? {})
    .filter(([, value]) => typeof value === "string" && value.trim().length > 0)
    .map(([platform, value]) => {
      let raw = (value as string).trim()
      const config = socialConfig[platform]
      let url = raw
      if (!raw.startsWith("http://") && !raw.startsWith("https://")) {
        raw = raw.replace(/^@/, "")
        const base = config?.baseUrl ?? "https://"
        url = base.endsWith("/") || base.endsWith("@") ? `${base}${raw}` : `${base}/${raw}`
      }
      return { platform, label: config?.label ?? platform, url }
    })
}

/**
 * Loads site identity, the primary menu and social links, and registers their cache hints.
 */
export async function loadSiteChrome(Astro: AstroGlobal) {
  const [settingsResult, menuResult] = await Promise.all([
    getSiteSettingsWithCacheHint(),
    getMenuWithCacheHint("primary"),
  ])

  if (Astro.cache?.enabled) {
    Astro.cache.set(settingsResult.cacheHint)
    Astro.cache.set(menuResult.cacheHint)
  }

  const identity = resolveStarterSiteIdentity(settingsResult.data)
  const menuItems: NavItem[] = (menuResult.data?.items ?? []).map((item) => ({
    label: item.label,
    url: item.url,
    target: item.target ?? undefined,
  }))

  return {
    ...identity,
    menuItems,
    socialLinks: resolveSocialLinks(identity.social as Record<string, unknown> | undefined),
  }
}

const TRAILING_SLASH = /\/$/

/** `aria-current` for a nav link: "page" on the page itself, "true" on its parent section. */
export function navCurrent(url: string, current: URL): "page" | "true" | undefined {
  let target: URL
  try {
    target = new URL(url, current)
  } catch {
    return undefined
  }
  if (target.origin !== current.origin || target.hash) return undefined
  if (target.search && target.search !== current.search) return undefined
  const path = target.pathname.replace(TRAILING_SLASH, "") || "/"
  const currentPath = current.pathname.replace(TRAILING_SLASH, "") || "/"
  if (path === currentPath) return "page"
  if (path !== "/" && currentPath.startsWith(`${path}/`)) return "true"
  return undefined
}
