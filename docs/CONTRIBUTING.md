# Contributing

Thanks for your interest! This is a small, approachable codebase — a great place
to make your first contribution.

## Setup

```bash
npm install
npm run dev
```

## Before you open a PR

- **Type-check & build must pass:** `npm run build` (runs strict `tsc` + Vite).
- Keep the existing code style: functional React components, hooks, Tailwind
  utility classes, no new heavy dependencies.
- Match the surrounding accessibility patterns (labels, focus, keyboard).

## Good first contributions

- **Add games** — see [ADD_A_GAME.md](ADD_A_GAME.md). Keep facts accurate and
  descriptions original (a sentence or two in your own words).
- **New genres** — extend the `Genre` union in `src/types.ts`.
- **UI polish** — animations, empty states, responsive tweaks.
- **A11y improvements** — screen-reader testing, contrast, focus order.

## Guidelines for game data

- Use **factual** metadata (developer, year, platforms).
- Write **original** descriptions — do not copy marketing/store copy verbatim.
- Do **not** commit copyrighted images. Prefer generated art, or link to
  official media by URL (`coverUrl` / `screenshotUrls`) rather than bundling it.

## Commit style

Short, imperative subject lines (e.g. `Add Outer Wilds to the library`).

## Code of conduct

Be kind and constructive. Assume good faith.
