import { useMemo, useState } from 'react'
import type { Game, Genre, Theme } from './types'
import { useLibrary, type SortKey } from './useLibrary'
import { GameCard } from './components/GameCard'
import { GameDetail } from './components/GameDetail'
import { GameForm, type GameDraft } from './components/GameForm'
import { MoonIcon, PirateHatIcon, PlusIcon, SearchIcon, SunIcon } from './components/icons'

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

export default function App() {
  const lib = useLibrary()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState<Genre | 'All'>('All')
  const [sort, setSort] = useState<SortKey>('rating')
  const [favOnly, setFavOnly] = useState(false)
  const [selected, setSelected] = useState<Game | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Game | null>(null)
  // The pirate theme is purely cosmetic — the library shows every game, exactly
  // like the light/dark themes. `pirate` only drives styling below.
  const pirate = lib.theme === 'pirate'

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = lib.allGames.filter((g) => {
      if (favOnly && !lib.favorites.includes(g.id)) return false
      if (genre !== 'All' && g.genre !== genre) return false
      if (!q) return true
      return (
        g.title.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q)) ||
        g.genre.toLowerCase().includes(q)
      )
    })
    list = [...list].sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'year') return b.year - a.year
      return b.rating - a.rating
    })
    return list
  }, [lib.allGames, lib.favorites, query, genre, sort, favOnly])

  // Keep the selected game object in sync after edits.
  const selectedLive = selected ? lib.allGames.find((g) => g.id === selected.id) ?? null : null

  const openEdit = (g: Game) => {
    setEditing(g)
    setSelected(null)
    setFormOpen(true)
  }

  const handleSave = (draft: GameDraft) => {
    if (editing) lib.updateGame(editing.id, draft)
    else lib.addGame(draft)
    setFormOpen(false)
    setEditing(null)
  }

  return (
    <div
      className={
        'min-h-full text-slate-900 dark:text-slate-100 transition-colors ' +
        (pirate
          ? 'bg-amber-50 dark:bg-[#0a0f0a]'
          : 'bg-slate-50 dark:bg-[#0b1020]')
      }
    >
      {/* Header */}
      <header
        className={
          'sticky top-0 z-30 border-b backdrop-blur-md ' +
          (pirate
            ? 'border-amber-300/60 bg-amber-50/85 dark:border-amber-500/20 dark:bg-[#0a0f0a]/85'
            : 'border-slate-200/70 bg-slate-50/85 dark:border-white/10 dark:bg-[#0b1020]/85')
        }
      >
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2 font-extrabold tracking-tight">
            <span
              className={
                'grid h-9 w-9 place-items-center rounded-xl text-lg text-white shadow-lg transition ' +
                (pirate
                  ? 'bg-gradient-to-br from-amber-500 to-rose-600'
                  : 'bg-gradient-to-br from-indigo-500 to-fuchsia-500')
              }
            >
              {pirate ? <PirateHatIcon className="h-5 w-5" /> : '🎮'}
            </span>
            <span className="hidden sm:inline">
              {pirate ? "Pirate's Cove" : 'Indie Game Library'}
            </span>
          </div>

          <div className="relative ml-auto w-full max-w-xs">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games, studios, tags…"
              aria-label="Search games"
              className="w-full rounded-full border-0 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:ring-white/10"
            />
          </div>

          {/* One merged theme control: light → dark → pirate → light. */}
          <button
            onClick={lib.cycleTheme}
            aria-label={`Theme: ${lib.theme}. Switch to ${nextThemeLabel(lib.theme)}.`}
            title={`Theme: ${themeLabel(lib.theme)} — click for ${nextThemeLabel(lib.theme)}`}
            className={
              'grid h-10 w-10 shrink-0 place-items-center rounded-full shadow-sm ring-1 transition active:scale-95 ' +
              (pirate
                ? 'bg-amber-500 text-white ring-amber-600/40 hover:bg-amber-600'
                : 'bg-white text-slate-600 ring-black/5 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:ring-white/10 dark:hover:bg-slate-700')
            }
          >
            {lib.theme === 'light' ? (
              <MoonIcon className="h-5 w-5" />
            ) : lib.theme === 'dark' ? (
              <PirateHatIcon className="h-5 w-5" />
            ) : (
              <SunIcon className="h-5 w-5" />
            )}
          </button>

          <button
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
            className="hidden shrink-0 items-center gap-1.5 rounded-full bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-600 active:scale-95 sm:inline-flex"
          >
            <PlusIcon className="h-5 w-5" />
            Add game
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/10">
        <div
          className={
            'absolute inset-0 ' +
            (pirate
              ? 'bg-gradient-to-br from-amber-500/20 via-rose-600/10 to-transparent'
              : 'bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/10 to-transparent')
          }
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:py-14">
          {pirate ? (
            <>
              <h1 className="flex max-w-2xl items-center gap-3 text-3xl font-extrabold leading-tight sm:text-5xl">
                <PirateHatIcon className="h-9 w-9 shrink-0 text-amber-500 sm:h-12 sm:w-12" />
                <span>
                  Ahoy — the{' '}
                  <span className="bg-gradient-to-r from-amber-500 to-rose-600 bg-clip-text text-transparent">
                    Pirate's Cove
                  </span>{' '}
                  theme.
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
                Same full library of {lib.allGames.length} handpicked indies — now with
                a swashbuckling coat of paint. Browse details, screenshots and gameplay,
                grab store &amp; download links, and favorite your treasure. 🏴‍☠️
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Stat value={lib.allGames.length} label="Games" />
                <Stat value={GENRES.length} label="Genres" />
                <Stat value={lib.favorites.length} label="Favorites" />
              </div>
            </>
          ) : (
            <>
              <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
                Discover the best <span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">indie games</span>.
              </h1>
              <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
                Browse details, screenshots and gameplay for {lib.allGames.length} handpicked titles.
                Favorite the ones you love, jump straight to the store, and add your own.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Stat value={lib.allGames.length} label="Games" />
                <Stat value={GENRES.length} label="Genres" />
                <Stat value={lib.favorites.length} label="Favorites" />
              </div>
            </>
          )}
        </div>
      </section>

      {/* Controls */}
      <div className="sticky top-[61px] z-20 border-b border-slate-200/70 bg-slate-50/85 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1020]/85">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Chip active={genre === 'All' && !favOnly} onClick={() => { setGenre('All'); setFavOnly(false) }}>
              All
            </Chip>
            <Chip active={favOnly} onClick={() => setFavOnly((v) => !v)}>
              ♥ Favorites
            </Chip>
            <span className="mx-1 h-5 w-px shrink-0 bg-slate-300 dark:bg-white/10" />
            {GENRES.map((g) => (
              <Chip key={g} active={genre === g} onClick={() => { setGenre(genre === g ? 'All' : g); }}>
                {g}
              </Chip>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {visible.length} {visible.length === 1 ? 'game' : 'games'}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-slate-500 dark:text-slate-400">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-lg border-0 bg-white px-2.5 py-1.5 text-sm font-medium shadow-sm ring-1 ring-black/5 outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:ring-white/10"
              >
                <option value="rating">Top rated</option>
                <option value="year">Newest</option>
                <option value="title">A–Z</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Grid */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {visible.length === 0 ? (
          <div className="py-24 text-center text-slate-500">
            <p className="text-5xl">{pirate ? '🏴‍☠️' : '🕹️'}</p>
            <p className="mt-4 font-medium">No games match your filters.</p>
            <button
              onClick={() => { setQuery(''); setGenre('All'); setFavOnly(false) }}
              className="mt-4 rounded-full bg-indigo-500 px-5 py-2 text-sm font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
            {visible.map((g) => (
              <GameCard
                key={g.id}
                game={g}
                favorite={lib.favorites.includes(g.id)}
                showDownload={pirate}
                onOpen={setSelected}
                onToggleFavorite={lib.toggleFavorite}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200/70 py-8 text-center text-sm text-slate-500 dark:border-white/10">
        <p>
          Built with React + Vite + Tailwind · Cover art & screenshots generated procedurally.
        </p>
        <p className="mt-1">Your favorites and added games are saved locally on this device.</p>
      </footer>

      {/* Floating add button (mobile) */}
      <button
        onClick={() => { setEditing(null); setFormOpen(true) }}
        aria-label="Add game"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-indigo-500 text-white shadow-xl shadow-indigo-500/40 transition active:scale-95 sm:hidden"
      >
        <PlusIcon className="h-7 w-7" />
      </button>

      {selectedLive && (
        <GameDetail
          game={selectedLive}
          favorite={lib.favorites.includes(selectedLive.id)}
          onClose={() => setSelected(null)}
          onToggleFavorite={lib.toggleFavorite}
          onEdit={openEdit}
          onDelete={lib.deleteGame}
        />
      )}

      {formOpen && (
        <GameForm
          initial={editing}
          onClose={() => { setFormOpen(false); setEditing(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

const THEME_LABELS: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  pirate: "Pirate's Cove",
}

function themeLabel(t: Theme): string {
  return THEME_LABELS[t]
}

/** The theme the cycle button will switch to next (light → dark → pirate → …). */
function nextThemeLabel(t: Theme): string {
  const next: Theme = t === 'light' ? 'dark' : t === 'dark' ? 'pirate' : 'light'
  return THEME_LABELS[next]
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-xl bg-white/70 px-4 py-2 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
      <div className="text-xl font-bold">{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={
        'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition active:scale-95 ' +
        (active
          ? 'bg-indigo-500 text-white shadow'
          : 'bg-white text-slate-600 ring-1 ring-black/5 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:ring-white/10 dark:hover:bg-slate-700')
      }
    >
      {children}
    </button>
  )
}
