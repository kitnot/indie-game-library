import { useState } from 'react'
import type { Game } from '../types'
import { coverArt, coverFor, screenshotArt, screenshotsFor } from '../lib/art'
import {
  downloadLabelFor,
  downloadLinkFor,
  formatUsd,
  hasDiscount,
  hasDownload,
  priceLabelFor,
  storeLabelFor,
  storeLinkFor,
  youtubeSearchFor,
} from '../lib/links'
import { Modal } from './Modal'
import { Lightbox } from './Lightbox'
import { SmartImage } from './SmartImage'
import { DownloadIcon, HeartIcon, PlayIcon, StarIcon, StoreIcon } from './icons'

interface GameDetailProps {
  game: Game
  favorite: boolean
  onClose: () => void
  onToggleFavorite: (id: string) => void
  onEdit: (game: Game) => void
  onDelete: (id: string) => void
}

export function GameDetail({
  game,
  favorite,
  onClose,
  onToggleFavorite,
  onEdit,
  onDelete,
}: GameDetailProps) {
  const shots = screenshotsFor(game)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [showVideo, setShowVideo] = useState(false)

  return (
    <Modal onClose={onClose} wide labelledBy="detail-title">
      {/* Hero banner */}
      <div className="relative h-44 w-full overflow-hidden sm:h-56">
        <SmartImage
          src={shots[0]}
          fallback={screenshotArt(game.title, 0)}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent dark:from-slate-900 dark:via-slate-900/40" />
        <div className="absolute bottom-0 left-0 flex items-end gap-4 p-4 sm:p-6">
          <SmartImage
            src={coverFor(game)}
            fallback={coverArt(game.title, game.genre)}
            alt={`${game.title} cover art`}
            className="h-28 w-21 shrink-0 rounded-xl object-cover shadow-lg ring-1 ring-black/10 sm:h-36 sm:w-27"
            style={{ width: '5.25rem' }}
          />
          <div className="pb-1">
            <h2 id="detail-title" className="text-2xl font-bold leading-tight sm:text-3xl">
              {game.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {game.developer} · {game.year}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-indigo-500 px-3 py-1 text-sm font-semibold text-white">
            {game.genre}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
            <StarIcon className="h-4 w-4" filled />
            {(game.rating / 10).toFixed(1)} / 10
          </span>
          <span className="inline-flex items-center gap-2">
            {hasDiscount(game) && (
              <span className="rounded-full bg-lime-400 px-2 py-1 text-xs font-extrabold text-lime-950">
                -{game.discountPercent}%
              </span>
            )}
            {hasDiscount(game) && (
              <span className="text-sm font-medium text-slate-400 line-through">
                {formatUsd(game.price!)}
              </span>
            )}
            <span
              className={
                'rounded-full px-3 py-1 text-sm font-semibold ' +
                (game.free || !game.price
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                  : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200')
              }
            >
              {priceLabelFor(game)}
            </span>
          </span>
          {game.drmFree && (
            <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
              DRM-free
            </span>
          )}
          {game.custom && (
            <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              Added by you
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap gap-2.5">
          {hasDownload(game) && (
            <a
              href={downloadLinkFor(game)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-95"
            >
              <DownloadIcon className="h-5 w-5" />
              {downloadLabelFor(game)}
            </a>
          )}
          <a
            href={storeLinkFor(game)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1b2838] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2a475e] active:scale-95"
          >
            <StoreIcon className="h-5 w-5" />
            {storeLabelFor(game)}
          </a>
          <button
            onClick={() => setShowVideo(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600 active:scale-95"
          >
            <PlayIcon className="h-5 w-5" />
            Gameplay
          </button>
          <button
            onClick={() => onToggleFavorite(game.id)}
            aria-pressed={favorite}
            className={
              'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-95 ' +
              (favorite
                ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700')
            }
          >
            <HeartIcon className="h-5 w-5" filled={favorite} />
            {favorite ? 'Favorited' : 'Favorite'}
          </button>
        </div>

        {/* Description */}
        <p className="mt-5 leading-relaxed text-slate-700 dark:text-slate-300">
          {game.description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {game.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              #{t}
            </span>
          ))}
        </div>

        {/* Platforms */}
        <div className="mt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Platforms
          </h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {game.platforms.map((p) => (
              <span
                key={p}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Screenshots */}
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-semibold">Screenshots</h3>
          <div className="no-scrollbar -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
            {shots.map((src, i) => (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className="relative aspect-video w-64 shrink-0 snap-start overflow-hidden rounded-xl ring-1 ring-black/10 transition hover:opacity-90 dark:ring-white/10"
                aria-label={`Open screenshot ${i + 1} of ${game.title}`}
              >
                <SmartImage
                  src={src}
                  fallback={screenshotArt(game.title, i)}
                  alt={`${game.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Manage (custom games only) */}
        {game.custom && (
          <div className="mt-6 flex gap-2 border-t border-slate-200 pt-4 dark:border-slate-700">
            <button
              onClick={() => onEdit(game)}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete "${game.title}" from your library?`)) {
                  onDelete(game.id)
                  onClose()
                }
              }}
              className="rounded-lg bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-300"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={shots}
          index={lightbox}
          title={game.title}
          onClose={() => setLightbox(null)}
          onIndex={setLightbox}
        />
      )}

      {showVideo && (
        <VideoModal
          game={game}
          onClose={() => setShowVideo(false)}
        />
      )}
    </Modal>
  )
}

function VideoModal({ game, onClose }: { game: Game; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {game.youtubeId ? (
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${game.youtubeId}?autoplay=1&rel=0`}
              title={`${game.title} gameplay`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center text-white">
            <PlayIcon className="h-14 w-14 opacity-80" />
            <p className="max-w-sm text-sm text-slate-300">
              No embedded trailer set for <span className="font-semibold">{game.title}</span> yet.
              Watch real gameplay on YouTube:
            </p>
            <a
              href={youtubeSearchFor(game)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-rose-600"
            >
              Search “{game.title} gameplay” ↗
            </a>
            <p className="text-xs text-slate-500">
              Tip: edit this game to add a YouTube video ID for an inline player.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
