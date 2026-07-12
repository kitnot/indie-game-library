export type Genre =
  | 'Platformer'
  | 'Metroidvania'
  | 'RPG'
  | 'Roguelike'
  | 'Adventure'
  | 'Puzzle'
  | 'Simulation'
  | 'Shooter'
  | 'Strategy'
  | 'Horror'

export interface Game {
  id: string
  title: string
  developer: string
  year: number
  genre: Genre
  /** short one-liner shown on the card */
  tagline: string
  /** longer description shown on the detail view */
  description: string
  tags: string[]
  /** 0–100 review score */
  rating: number
  platforms: string[]
  /** Optional real cover image URL. If absent, procedural art is generated. */
  coverUrl?: string
  /** Optional real screenshot URLs. If absent, procedural scenes are generated. */
  screenshotUrls?: string[]
  /** YouTube video id for the gameplay/trailer embed (optional). */
  youtubeId?: string
  /** Direct store/purchase link (e.g. Steam). If absent, a Steam search link is used. */
  storeUrl?: string
  /**
   * Direct download / "get the game" link from a LEGITIMATE source only —
   * itch.io, GOG, Steam, Epic, Humble, or the developer's own site. Used by the
   * download ("Pirate's Cove") view. Never a warez/piracy link.
   */
  downloadUrl?: string
  /** Which legitimate storefront the downloadUrl points at (drives the label/badge). */
  downloadSource?: DownloadSource
  /** true when the download is DRM-free (you own the files outright, e.g. GOG / itch.io). */
  drmFree?: boolean
  /** true when the game is legitimately free (or free-to-play) at the download link. */
  free?: boolean
  /** Approximate base (full) price in USD. Omit (or 0) for free games — see `free`. */
  price?: number
  /** Active discount as a whole percent (e.g. 20 = -20%). Applied to `price`. */
  discountPercent?: number
  /** true for games added by the user (editable/removable). */
  custom?: boolean
}

/** App theme. `pirate` is the merged "Pirate's Cove" download theme. */
export type Theme = 'light' | 'dark' | 'pirate'

/** Legitimate storefronts we surface direct downloads from. */
export type DownloadSource =
  | 'itch.io'
  | 'GOG'
  | 'Steam'
  | 'Epic'
  | 'Humble'
  | 'Developer'
