import type { ImageValue } from "emdash"

/** An image as the EmDash `<Image>` accepts it: a media field value (`{ src, alt, … }`) or a URL. */
export type MediaImage = ImageValue | string

/**
 * An image slot. Without `image`, Cover renders a labelled placeholder.
 */
export interface Picture {
  image?: MediaImage | null
  alt: string
  /** Placeholder tint (cover-1 … cover-3). */
  tone?: 1 | 2 | 3
}
