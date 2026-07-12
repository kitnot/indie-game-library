# 🎮 Indie Game Library

An interactive, accessible, installable web app for discovering indie games —
with details, screenshots, gameplay videos and direct store (Steam) links.
Works on **web, mobile web, and as an installable app (PWA)** from a single
codebase.

![Tech](https://img.shields.io/badge/React-18-61dafb) ![Tech](https://img.shields.io/badge/Vite-6-646cff) ![Tech](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tech](https://img.shields.io/badge/TailwindCSS-4-38bdf8)

## ✨ Features

- **Big curated library** — dozens of real indie games with developer, year,
  genre, rating, tags, platforms and descriptions.
- **Store links** — every game links straight to its **Steam** page (or any
  store URL you set: GOG, itch.io, Epic, eShop…).
- **Screenshots + lightbox** — swipeable screenshot rail with a full-screen,
  keyboard-navigable viewer (← / → / Esc).
- **Gameplay video** — inline YouTube player when a video ID is set, with a
  reliable "search gameplay on YouTube" fallback otherwise.
- **Search, filter & sort** — by title/studio/tag, by genre, by favorites, and
  sort by rating / newest / A–Z.
- **Favorites** — heart any game; saved locally on your device.
- **Add your own games** — a full add/edit form (cover URL, screenshots,
  video, store link) persisted in the browser.
- **Light & dark themes** — follows your OS preference, toggle any time.
- **Accessible & responsive** — keyboard support, focus management, ARIA
  labels, reduced-motion support, safe-area/notch aware, mobile-first grid.
- **Offline-first PWA** — installable, works without a network after first load.

## 🖼️ About the artwork

Games show **official cover art and gameplay screenshots** pulled at build-time
from **Steam's public API** (see [`scripts/fetch-steam.mjs`](scripts/fetch-steam.mjs)
→ [`src/data/media.ts`](src/data/media.ts)). Images are loaded directly from
Steam's CDN by URL — none are bundled into the repo.

If any official image fails to load (offline, CDN change, or a game you add with
no media), the UI **automatically falls back to original, procedurally
generated art** (deterministic SVG from the title — see
[`src/lib/art.ts`](src/lib/art.ts)), so the library never shows a broken image.

To refresh or extend the official media, edit the app-id map in
`scripts/fetch-steam.mjs` and run `node scripts/fetch-steam.mjs`.

## 🚀 Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
```

Open the **Network** URL it prints on your phone (same Wi-Fi) to try the mobile
experience, then use "Add to Home Screen" to install it as an app.

## 🏗️ Build & preview

```bash
npm run build     # type-check (strict) + production bundle into dist/
npm run preview   # serve the production build locally
```

## 🌐 Deploy

The app is fully static — deploy the `dist/` folder to Netlify, Vercel, GitHub
Pages, Cloudflare Pages, or any static host.

## 📚 Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — how the code is organized.
- [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) — how to add games & contribute.
- [docs/ADD_A_GAME.md](docs/ADD_A_GAME.md) — the game data format explained.

## 🧱 Tech stack

React 18 · TypeScript (strict) · Vite 6 · Tailwind CSS 4 · vite-plugin-pwa

## 📄 License

[MIT](LICENSE) — game facts belong to their respective developers; this project
bundles no copyrighted game assets.
