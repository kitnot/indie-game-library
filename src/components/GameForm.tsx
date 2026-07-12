import { useState } from 'react'
import type { DownloadSource, Game, Genre } from '../types'
import { Modal } from './Modal'

const DOWNLOAD_SOURCES: DownloadSource[] = [
  'itch.io',
  'GOG',
  'Steam',
  'Epic',
  'Humble',
  'Developer',
]

const GENRES: Genre[] = [
  'Platformer',
  'Metroidvania',
  'RPG',
  'Roguelike',
  'Adventure',
  'Puzzle',
  'Simulation',
  'Shooter',
  'Strategy',
  'Horror',
]

export type GameDraft = Omit<Game, 'id' | 'custom'>

interface GameFormProps {
  initial?: Game | null
  onClose: () => void
  onSave: (draft: GameDraft) => void
}

export function GameForm({ initial, onClose, onSave }: GameFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [developer, setDeveloper] = useState(initial?.developer ?? '')
  const [year, setYear] = useState(String(initial?.year ?? new Date().getFullYear()))
  const [genre, setGenre] = useState<Genre>(initial?.genre ?? 'Adventure')
  const [tagline, setTagline] = useState(initial?.tagline ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [rating, setRating] = useState(String(initial?.rating ?? 80))
  const [price, setPrice] = useState(initial?.price != null ? String(initial.price) : '')
  const [discountPercent, setDiscountPercent] = useState(
    initial?.discountPercent != null ? String(initial.discountPercent) : '',
  )
  const [tags, setTags] = useState((initial?.tags ?? []).join(', '))
  const [platforms, setPlatforms] = useState((initial?.platforms ?? ['PC']).join(', '))
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? '')
  const [youtubeId, setYoutubeId] = useState(initial?.youtubeId ?? '')
  const [storeUrl, setStoreUrl] = useState(initial?.storeUrl ?? '')
  const [downloadUrl, setDownloadUrl] = useState(initial?.downloadUrl ?? '')
  const [downloadSource, setDownloadSource] = useState<DownloadSource | ''>(
    initial?.downloadSource ?? '',
  )
  const [drmFree, setDrmFree] = useState(Boolean(initial?.drmFree))
  const [free, setFree] = useState(Boolean(initial?.free))
  const [screenshots, setScreenshots] = useState((initial?.screenshotUrls ?? []).join('\n'))

  const valid = title.trim() && developer.trim()

  const submit = () => {
    if (!valid) return
    const draft: GameDraft = {
      title: title.trim(),
      developer: developer.trim(),
      year: clampInt(year, 1970, 2100, new Date().getFullYear()),
      genre,
      tagline: tagline.trim() || `${genre} by ${developer.trim()}`,
      description: description.trim() || 'No description yet.',
      rating: clampInt(rating, 0, 100, 80),
      price: parsePrice(price),
      discountPercent: parseDiscount(discountPercent),
      tags: splitList(tags),
      platforms: splitList(platforms).length ? splitList(platforms) : ['PC'],
      coverUrl: coverUrl.trim() || undefined,
      youtubeId: parseYoutubeId(youtubeId.trim()) || undefined,
      storeUrl: storeUrl.trim() || undefined,
      downloadUrl: downloadUrl.trim() || undefined,
      downloadSource: downloadSource || undefined,
      drmFree: drmFree || undefined,
      free: free || undefined,
      screenshotUrls: screenshots
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean),
    }
    if (!draft.screenshotUrls?.length) delete draft.screenshotUrls
    onSave(draft)
  }

  return (
    <Modal onClose={onClose} title={initial ? 'Edit game' : 'Add a game'}>
      <div className="p-5 pt-12">
        <h2 className="mb-4 text-xl font-bold">{initial ? 'Edit game' : 'Add a game'}</h2>

        <div className="grid grid-cols-2 gap-3">
          <Field className="col-span-2" label="Title *">
            <input className={input} value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Hollow Knight" autoFocus />
          </Field>
          <Field label="Developer *">
            <input className={input} value={developer} onChange={(e) => setDeveloper(e.target.value)}
              placeholder="Studio name" />
          </Field>
          <Field label="Year">
            <input className={input} value={year} onChange={(e) => setYear(e.target.value)}
              inputMode="numeric" />
          </Field>
          <Field label="Genre">
            <select className={input} value={genre} onChange={(e) => setGenre(e.target.value as Genre)}>
              {GENRES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </Field>
          <Field label="Rating (0–100)">
            <input className={input} value={rating} onChange={(e) => setRating(e.target.value)}
              inputMode="numeric" />
          </Field>
          <Field label="Price (USD, blank = free)">
            <input className={input} value={price} onChange={(e) => setPrice(e.target.value)}
              inputMode="decimal" placeholder="e.g. 14.99" />
          </Field>
          <Field label="Discount % (blank = none)">
            <input className={input} value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)}
              inputMode="numeric" placeholder="e.g. 20" />
          </Field>
          <Field className="col-span-2" label="Tagline">
            <input className={input} value={tagline} onChange={(e) => setTagline(e.target.value)}
              placeholder="One-line hook" />
          </Field>
          <Field className="col-span-2" label="Description">
            <textarea className={input} rows={3} value={description}
              onChange={(e) => setDescription(e.target.value)} placeholder="What's it about?" />
          </Field>
          <Field label="Tags (comma-separated)">
            <input className={input} value={tags} onChange={(e) => setTags(e.target.value)}
              placeholder="Atmospheric, Difficult" />
          </Field>
          <Field label="Platforms (comma-separated)">
            <input className={input} value={platforms} onChange={(e) => setPlatforms(e.target.value)}
              placeholder="PC, Switch" />
          </Field>
          <Field className="col-span-2" label="Store link (Steam / itch.io / GOG …)">
            <input className={input} value={storeUrl} onChange={(e) => setStoreUrl(e.target.value)}
              placeholder="https://store.steampowered.com/app/…" />
          </Field>
          <Field className="col-span-2" label="Download link — legitimate sources only (itch.io / GOG / dev site)">
            <input className={input} value={downloadUrl} onChange={(e) => setDownloadUrl(e.target.value)}
              placeholder="https://developer.itch.io/game" />
          </Field>
          <Field label="Download source">
            <select className={input} value={downloadSource}
              onChange={(e) => setDownloadSource(e.target.value as DownloadSource | '')}>
              <option value="">Auto (from link)</option>
              {DOWNLOAD_SOURCES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Download flags">
            <div className="flex h-full items-center gap-4 px-1 pt-1">
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} />
                Free
              </label>
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                <input type="checkbox" checked={drmFree} onChange={(e) => setDrmFree(e.target.checked)} />
                DRM-free
              </label>
            </div>
          </Field>
          <Field className="col-span-2" label="Cover image URL (optional)">
            <input className={input} value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="Leave blank for auto-generated art" />
          </Field>
          <Field className="col-span-2" label="YouTube gameplay link or ID (optional)">
            <input className={input} value={youtubeId} onChange={(e) => setYoutubeId(e.target.value)}
              placeholder="https://youtu.be/… or the video id" />
          </Field>
          <Field className="col-span-2" label="Screenshot URLs (one per line, optional)">
            <textarea className={input} rows={2} value={screenshots}
              onChange={(e) => setScreenshots(e.target.value)}
              placeholder="Leave blank for auto-generated scenes" />
          </Field>
        </div>

        <div className="mt-5 flex gap-2">
          <button onClick={onClose}
            className="flex-1 rounded-xl bg-slate-100 py-3 font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
            Cancel
          </button>
          <button onClick={submit} disabled={!valid}
            className="flex-1 rounded-xl bg-indigo-500 py-3 font-semibold text-white transition hover:bg-indigo-600 active:scale-95 disabled:opacity-40">
            {initial ? 'Save changes' : 'Add game'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

const input =
  'w-full rounded-xl border-0 bg-slate-100 px-3.5 py-2.5 text-slate-900 outline-none ring-1 ring-black/5 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-slate-100 dark:ring-white/10'

function Field({
  label,
  children,
  className = '',
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <label className={'block ' + className}>
      <span className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>
      {children}
    </label>
  )
}

function splitList(s: string): string[] {
  return s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
}

function clampInt(s: string, min: number, max: number, fallback: number): number {
  const n = parseInt(s, 10)
  if (Number.isNaN(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

/** Parse a price string into a non-negative number, or undefined when blank/free. */
function parsePrice(s: string): number | undefined {
  const t = s.trim().replace(/^\$/, '')
  if (!t) return undefined
  const n = parseFloat(t)
  if (Number.isNaN(n) || n <= 0) return undefined
  return Math.round(n * 100) / 100
}

/** Parse a discount percent (1–99), or undefined when blank/invalid. */
function parseDiscount(s: string): number | undefined {
  const t = s.trim().replace(/%$/, '')
  if (!t) return undefined
  const n = parseInt(t, 10)
  if (Number.isNaN(n) || n <= 0) return undefined
  return Math.min(99, n)
}

/** Accept a raw id or any common YouTube URL and extract the id. */
function parseYoutubeId(input: string): string {
  if (!input) return ''
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/,
  ]
  for (const p of patterns) {
    const m = input.match(p)
    if (m) return m[1]
  }
  // Already looks like a bare id.
  if (/^[\w-]{11}$/.test(input)) return input
  return ''
}
