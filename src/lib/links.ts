import type { DownloadSource, Game } from '../types'

/**
 * The store/purchase link for a game. Uses an explicit `storeUrl` when set,
 * otherwise falls back to a Steam store search that reliably lands on the
 * correct title's page.
 */
export function storeLinkFor(g: Pick<Game, 'title' | 'storeUrl'>): string {
  if (g.storeUrl) return g.storeUrl
  return `https://store.steampowered.com/search/?term=${encodeURIComponent(g.title)}`
}

/** Label the store button based on the host of the link. */
export function storeLabelFor(g: Pick<Game, 'title' | 'storeUrl'>): string {
  const url = g.storeUrl ?? ''
  if (!url || url.includes('steampowered')) return 'View on Steam'
  if (url.includes('gog.com')) return 'View on GOG'
  if (url.includes('epicgames')) return 'Epic Games Store'
  if (url.includes('itch.io')) return 'View on itch.io'
  if (url.includes('nintendo')) return 'Nintendo eShop'
  return 'Visit store page'
}

/** Format a USD amount like "$14.99". */
export function formatUsd(n: number): string {
  return '$' + n.toFixed(2)
}

/** True when the game has an active, meaningful discount off a real price. */
export function hasDiscount(g: Pick<Game, 'price' | 'discountPercent' | 'free'>): boolean {
  return Boolean(!g.free && g.price && g.discountPercent && g.discountPercent > 0)
}

/** The current (discounted) price in USD. Equals the base price when no discount. */
export function currentPrice(g: Pick<Game, 'price' | 'discountPercent'>): number {
  const base = g.price ?? 0
  if (!g.discountPercent) return base
  return Math.round(base * (1 - g.discountPercent / 100) * 100) / 100
}

/**
 * Human-readable current price label. Free games (or price 0/undefined with
 * `free`) show "Free"; otherwise a USD price like "$14.99", reflecting any
 * active discount.
 */
export function priceLabelFor(g: Pick<Game, 'price' | 'discountPercent' | 'free'>): string {
  if (g.free || !g.price) return 'Free'
  return formatUsd(currentPrice(g))
}

/** A YouTube search link for gameplay, used when no explicit video id is set. */
export function youtubeSearchFor(g: Pick<Game, 'title'>): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(
    g.title + ' gameplay',
  )}`
}

/* ------------------------------------------------------------------ *
 * Downloads — LEGITIMATE sources only.
 *
 * The download view ("Pirate's Cove") is a fun theme over entirely legal
 * sources: itch.io, GOG, Steam, Epic, Humble and developer sites. We never
 * link to warez/piracy sites. Games without a real `downloadUrl` fall back to
 * a storefront search that reliably lands on a legal "get the game" page.
 * ------------------------------------------------------------------ */

/** True when a game has a legitimate download we can surface (direct link or a known source). */
export function hasDownload(g: Pick<Game, 'downloadUrl' | 'downloadSource'>): boolean {
  return Boolean(g.downloadUrl || g.downloadSource)
}

/** A GOG store search that lands on the matching title (DRM-free storefront). */
export function gogSearchFor(g: Pick<Game, 'title'>): string {
  return `https://www.gog.com/en/games?query=${encodeURIComponent(g.title)}`
}

/** An itch.io search for the title (huge for free / pay-what-you-want indies). */
export function itchSearchFor(g: Pick<Game, 'title'>): string {
  return `https://itch.io/search?q=${encodeURIComponent(g.title)}`
}

/**
 * The best legitimate "get the game" link for the download view. Prefers an
 * explicit `downloadUrl`; otherwise falls back to a storefront search based on
 * the game's declared `downloadSource`, then to Steam.
 */
export function downloadLinkFor(
  g: Pick<Game, 'title' | 'downloadUrl' | 'downloadSource' | 'storeUrl'>,
): string {
  if (g.downloadUrl) return g.downloadUrl
  switch (g.downloadSource) {
    case 'GOG':
      return gogSearchFor(g)
    case 'itch.io':
      return itchSearchFor(g)
    default:
      return storeLinkFor(g)
  }
}

/** Infer the download source from an explicit field or the link's host. */
export function downloadSourceFor(
  g: Pick<Game, 'downloadUrl' | 'downloadSource'>,
): DownloadSource {
  if (g.downloadSource) return g.downloadSource
  const url = g.downloadUrl ?? ''
  if (url.includes('itch.io')) return 'itch.io'
  if (url.includes('gog.com')) return 'GOG'
  if (url.includes('epicgames')) return 'Epic'
  if (url.includes('humblebundle') || url.includes('humble.com')) return 'Humble'
  if (url.includes('steampowered')) return 'Steam'
  return 'Developer'
}

/** Button label for the download action, e.g. "Download on itch.io". */
export function downloadLabelFor(
  g: Pick<Game, 'title' | 'downloadUrl' | 'downloadSource' | 'free'>,
): string {
  const verb = g.free ? 'Get free' : 'Download'
  const src = downloadSourceFor(g)
  return src === 'Developer' ? `${verb} from developer` : `${verb} on ${src}`
}
