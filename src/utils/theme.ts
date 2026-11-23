import type { AstroCookies } from "astro"

export type Theme = "day" | "night"

export const THEME_COOKIE = "theme"

/** Reads the saved theme. The older values `light` and `dark` are also accepted. */
export function readTheme(cookies: AstroCookies): Theme | undefined {
  const value = cookies.get(THEME_COOKIE)?.value
  if (value === "day" || value === "light") return "day"
  if (value === "night" || value === "dark") return "night"
  return undefined
}
