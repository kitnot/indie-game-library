# Adding a game

There are two ways to add games.

## 1. In the app (no code)

Click **Add game** (top-right, or the ➕ button on mobile), fill in the form and
save. Your game is stored in the browser and marked **YOURS** — you can edit or
delete it any time from its detail view. Only the title and developer are
required; everything else has sensible defaults, and art is auto-generated.

The form accepts:

- A **store link** (Steam / itch.io / GOG / Epic / eShop).
- A **cover image URL** (leave blank for generated art).
- A **YouTube link or ID** — pasting any `youtube.com/watch?v=…`, `youtu.be/…`
  or `embed/…` URL is fine; the ID is extracted automatically.
- **Screenshot URLs**, one per line (leave blank for generated scenes).

## 2. In the code (permanent, shipped with the app)

Add an entry to [`src/data/games.ts`](../src/data/games.ts):

```ts
{
  id: 'my-game',                 // unique, kebab-case
  title: 'My Game',
  developer: 'My Studio',
  year: 2024,
  genre: 'Adventure',            // one of the Genre union in src/types.ts
  tagline: 'A one-line hook.',
  description: 'A longer paragraph shown in the detail view.',
  tags: ['Atmospheric', 'Story-rich'],
  rating: 88,                    // 0–100
  platforms: ['PC', 'Switch'],

  // Optional real media (otherwise generated):
  coverUrl: 'https://…/cover.jpg',
  screenshotUrls: ['https://…/1.jpg', 'https://…/2.jpg'],
  youtubeId: 'dQw4w9WgXcQ',      // 11-char YouTube id
  storeUrl: 'https://store.steampowered.com/app/000000/My_Game/',
}
```

### Field reference

| Field            | Required | Notes                                                    |
| ---------------- | :------: | -------------------------------------------------------- |
| `id`             |    ✔     | Unique, stable string.                                   |
| `title`          |    ✔     | Display name.                                            |
| `developer`      |    ✔     | Studio / author.                                         |
| `year`           |    ✔     | Release year.                                            |
| `genre`          |    ✔     | Must be one of the `Genre` union (`src/types.ts`).       |
| `tagline`        |    ✔     | Short hook.                                              |
| `description`    |    ✔     | Longer blurb.                                            |
| `tags`           |    ✔     | Array of strings.                                        |
| `rating`         |    ✔     | 0–100 (shown as x/10).                                   |
| `platforms`      |    ✔     | Array of strings.                                        |
| `coverUrl`       |          | Real cover; omit for generated art.                      |
| `screenshotUrls` |          | Real screenshots; omit for generated scenes.             |
| `youtubeId`      |          | Enables the inline gameplay player.                      |
| `storeUrl`       |          | Direct store page; omit for a Steam search link.         |

To add a **new genre**, extend the `Genre` union in
[`src/types.ts`](../src/types.ts) — it will automatically appear in the filters
and the add/edit form.
