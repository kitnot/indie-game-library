/**
 * Procedural art engine.
 *
 * Generates deterministic, original cover art and "screenshot" scenes from a
 * game's title, so the library looks rich and consistent without hotlinking
 * any copyrighted assets. Everything is a data-URI SVG — no network, no files.
 */

/** Deterministic 32-bit hash from a string (FNV-1a). */
export function hashString(str: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** A tiny seeded PRNG (mulberry32) for stable per-title randomness. */
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hue(seed: number, offset = 0): number {
  return Math.round(((seed % 360) + offset) % 360)
}

const GENRE_ICONS: Record<string, string> = {
  Platformer: 'M4 20 L9 8 L14 16 L20 4',
  Metroidvania: 'M3 12 h6 v-6 h6 v6 h6',
  RPG: 'M12 3 L14 9 L20 9 L15 13 L17 20 L12 16 L7 20 L9 13 L4 9 L10 9 Z',
  Roguelike: 'M4 4 h16 v16 h-16 Z M8 8 h8 v8 h-8 Z',
  Adventure: 'M12 3 a9 9 0 1 0 0.01 0 M12 3 v18 M3 12 h18',
  Puzzle: 'M4 4 h7 v7 h-7 Z M13 4 h7 v7 h-7 Z M4 13 h7 v7 h-7 Z',
  Simulation: 'M3 20 h18 M6 20 v-8 h4 v8 M14 20 v-12 h4 v12',
  Shooter: 'M12 2 v20 M2 12 h20 M12 12 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
  Strategy: 'M4 20 L12 4 L20 20 Z M8 20 h8',
  Horror: 'M12 3 a9 9 0 0 0-9 9 v6 h4 v-3 h10 v3 h4 v-6 a9 9 0 0 0-9-9 Z',
}

/** Generate an original SVG cover (portrait 3:4) as a data URI. */
export function coverArt(title: string, genre: string): string {
  const seed = hashString(title)
  const rand = mulberry32(seed)
  const h1 = hue(seed)
  const h2 = hue(seed, 40 + Math.floor(rand() * 80))
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')

  // Scattered geometric "constellation" for texture.
  let shapes = ''
  const n = 5 + Math.floor(rand() * 5)
  for (let i = 0; i < n; i++) {
    const cx = Math.floor(rand() * 300)
    const cy = Math.floor(rand() * 380)
    const r = 10 + Math.floor(rand() * 60)
    const op = (0.05 + rand() * 0.15).toFixed(2)
    shapes += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="white" opacity="${op}"/>`
  }

  const icon = GENRE_ICONS[genre] ?? GENRE_ICONS.Adventure

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${h1} 70% 45%)"/>
      <stop offset="1" stop-color="hsl(${h2} 65% 22%)"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.3" cy="0.25" r="0.9">
      <stop offset="0" stop-color="hsl(${h1} 90% 70%)" stop-opacity="0.6"/>
      <stop offset="1" stop-color="hsl(${h1} 90% 70%)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="300" height="400" fill="url(#g)"/>
  ${shapes}
  <rect width="300" height="400" fill="url(#glow)"/>
  <g transform="translate(150 155)" stroke="white" stroke-width="6" fill="none"
     stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
    <g transform="translate(-24 -24) scale(2)"><path d="${icon}"/></g>
  </g>
  <text x="150" y="300" text-anchor="middle" font-family="system-ui, sans-serif"
    font-size="96" font-weight="800" fill="white" opacity="0.95">${escapeXml(initials)}</text>
  <rect x="0" y="360" width="300" height="40" fill="black" opacity="0.25"/>
</svg>`
  return svgToDataUri(svg)
}

/** Generate an original abstract "screenshot" scene (16:9) as a data URI. */
export function screenshotArt(title: string, index: number): string {
  const seed = hashString(title + '#' + index)
  const rand = mulberry32(seed)
  const h1 = hue(seed)
  const h2 = hue(seed, 60)

  // Layered parallax hills / skyline.
  let layers = ''
  const bands = 3 + Math.floor(rand() * 2)
  for (let b = 0; b < bands; b++) {
    const baseY = 150 + b * 55
    let d = `M0 360 L0 ${baseY}`
    for (let x = 0; x <= 640; x += 80) {
      const y = baseY + (rand() * 2 - 1) * 40
      d += ` L${x} ${Math.round(y)}`
    }
    d += ' L640 360 Z'
    const light = 30 + b * 12
    layers += `<path d="${d}" fill="hsl(${h2} 55% ${light}%)" opacity="0.9"/>`
  }

  // Floating orbs / stars.
  let stars = ''
  for (let i = 0; i < 22; i++) {
    const cx = Math.floor(rand() * 640)
    const cy = Math.floor(rand() * 180)
    const r = 1 + Math.floor(rand() * 3)
    stars += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="white" opacity="${(
      0.3 +
      rand() * 0.6
    ).toFixed(2)}"/>`
  }

  const sunX = 120 + Math.floor(rand() * 400)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${h1} 65% 22%)"/>
      <stop offset="1" stop-color="hsl(${(h1 + 30) % 360} 60% 45%)"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" fill="url(#sky)"/>
  ${stars}
  <circle cx="${sunX}" cy="110" r="46" fill="hsl(${(h1 + 45) % 360} 90% 70%)" opacity="0.9"/>
  ${layers}
</svg>`
  return svgToDataUri(svg)
}

function escapeXml(s: string): string {
  return s.replace(/[<>&'"]/g, (c) =>
    c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === "'" ? '&apos;' : '&quot;',
  )
}

function svgToDataUri(svg: string): string {
  // Use encodeURIComponent so the SVG works as an <img src>.
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

/** Cover for a game — real URL if provided, else procedural art. */
export function coverFor(g: { title: string; genre: string; coverUrl?: string }): string {
  return g.coverUrl || coverArt(g.title, g.genre)
}

/** Screenshots for a game — real URLs if provided, else 4 procedural scenes. */
export function screenshotsFor(g: { title: string; screenshotUrls?: string[] }): string[] {
  if (g.screenshotUrls && g.screenshotUrls.length) return g.screenshotUrls
  return [0, 1, 2, 3].map((i) => screenshotArt(g.title, i))
}
