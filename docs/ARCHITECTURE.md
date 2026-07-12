# Architecture

A small, dependency-light single-page app. All state lives on the client;
there is no backend. Data persists in `localStorage`.

## Directory layout

```
indie-game-library/
├─ index.html               # app entry, meta tags, theme color
├─ vite.config.ts           # Vite + React + Tailwind + PWA config
├─ public/                  # favicon + PWA icons (static, copied as-is)
├─ docs/                    # project documentation
└─ src/
   ├─ main.tsx              # React root
   ├─ App.tsx               # top-level UI: header, hero, filters, grid, modals
   ├─ index.css             # Tailwind import + global/a11y styles
   ├─ types.ts              # Game / Genre types
   ├─ useLibrary.ts         # central state hook (games, favorites, theme)
   ├─ data/
   │  └─ games.ts           # curated seed dataset (facts only)
   ├─ lib/
   │  ├─ art.ts             # procedural cover/screenshot SVG generator
   │  ├─ links.ts           # store + YouTube link helpers
   │  └─ storage.ts         # localStorage read/write + uid
   └─ components/
      ├─ GameCard.tsx       # grid tile
      ├─ GameDetail.tsx     # detail modal (+ inline video modal)
      ├─ Lightbox.tsx       # full-screen screenshot viewer
      ├─ GameForm.tsx       # add / edit game form
      ├─ Modal.tsx          # accessible dialog primitive
      └─ icons.tsx          # inline SVG icons
```

## Data flow

- [`useLibrary`](../src/useLibrary.ts) is the single source of truth. It merges
  the built-in `SEED_GAMES` with user-added `custom` games, and exposes
  favorites, theme, and CRUD actions.
- Every change to custom games / favorites / theme is written back to
  `localStorage` via effects, so state survives reloads.
- `App.tsx` derives the visible list (search + genre + favorites + sort) with a
  memoized selector and renders the grid + modals.

## Media strategy

Covers and screenshots are **generated**, not stored:

- [`art.ts`](../src/lib/art.ts) hashes the title into a seeded PRNG and emits a
  deterministic SVG data-URI. The same title always yields the same art.
- If a game provides `coverUrl` / `screenshotUrls`, those real URLs win.
- Videos use `youtubeId` for an inline `youtube-nocookie` embed; otherwise a
  YouTube search link is offered as a safe fallback.
- Store links use `storeUrl`, falling back to a Steam search that lands on the
  correct title.

## Accessibility

- Modals trap focus, restore it on close, lock body scroll, and close on
  Escape / backdrop click.
- The lightbox is arrow-key navigable.
- All interactive elements have `aria-label`s; toggles expose `aria-pressed`.
- `prefers-reduced-motion` disables animations; `:focus-visible` shows rings.

## Build

`npm run build` runs `tsc -b` (strict type-check) then `vite build`, emitting a
static `dist/` plus a service worker + web manifest from `vite-plugin-pwa`.
