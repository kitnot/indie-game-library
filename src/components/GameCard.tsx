import { memo } from 'react'
import type { Game } from '../types'
import { coverArt, coverFor } from '../lib/art'
import { downloadSourceFor, formatUsd, hasDiscount, priceLabelFor } from '../lib/links'
import { DownloadIcon, HeartIcon, StarIcon } from './icons'

interface GameCardProps {
  game: Game
  favorite: boolean
  /** When true (download view), surface a download-source badge on the cover. */
  showDownload?: boolean
  onOpen: (game: Game) => void
  onToggleFavorite: (id: string) => void
}

function GameCardBase({ game, favorite, showDownload, onOpen, onToggleFavorite }: GameCardProps) {
  return (
    <div className="group relative animate-fade-up">
      <button
        onClick={() => onOpen(game)}
        className="block w-full overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800 dark:ring-white/10"
        aria-label={`View details for ${game.title}`}
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={coverFor(game)}
            alt={`${game.title} cover art`}
            loading="lazy"
            onError={(e) => {
              const fallback = coverArt(game.title, game.genre)
              if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
            }}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 pt-10">
            <span className="inline-block rounded-full bg-indigo-500/90 px-2 py-0.5 text-[11px] font-semibold text-white">
              {game.genre}
            </span>
          </div>
          <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
            {hasDiscount(game) && (
              <span className="rounded-md bg-lime-400 px-1.5 py-0.5 text-[11px] font-extrabold text-lime-950 shadow">
                -{game.discountPercent}%
              </span>
            )}
            {game.custom && (
              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                YOURS
              </span>
            )}
            {showDownload && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/95 px-2 py-0.5 text-[10px] font-bold text-white shadow">
                <DownloadIcon className="h-3 w-3" />
                {game.free ? 'FREE' : downloadSourceFor(game)}
              </span>
            )}
          </div>
        </div>
        <div className="p-3">
          <h3 className="truncate font-semibold leading-tight text-slate-900 dark:text-white">
            {game.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
            {game.developer} · {game.year}
          </p>
          <div className="mt-2 flex items-center justify-between gap-1">
            <span className="flex items-center gap-1 text-amber-500">
              <StarIcon className="h-4 w-4" filled />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {(game.rating / 10).toFixed(1)}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1">
              {hasDiscount(game) && (
                <span className="text-[10px] font-medium text-slate-400 line-through">
                  {formatUsd(game.price!)}
                </span>
              )}
              <span
                className={
                  'rounded-md px-1.5 py-0.5 text-[11px] font-bold ' +
                  (game.free || !game.price
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200')
                }
              >
                {priceLabelFor(game)}
              </span>
            </span>
          </div>
        </div>
      </button>

      <button
        onClick={() => onToggleFavorite(game.id)}
        aria-pressed={favorite}
        aria-label={favorite ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`}
        className={
          'absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition active:scale-90 ' +
          (favorite
            ? 'bg-rose-500 text-white'
            : 'bg-black/40 text-white hover:bg-black/60')
        }
      >
        <HeartIcon className="h-5 w-5" filled={favorite} />
      </button>
    </div>
  )
}

export const GameCard = memo(GameCardBase)
