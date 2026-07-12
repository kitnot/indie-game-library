import { useEffect } from 'react'
import { screenshotArt } from '../lib/art'
import { SmartImage } from './SmartImage'
import { ChevronIcon, CloseIcon } from './icons'

interface LightboxProps {
  images: string[]
  index: number
  title: string
  onClose: () => void
  onIndex: (i: number) => void
}

/** Full-screen screenshot viewer with keyboard (←/→/Esc) navigation. */
export function Lightbox({ images, index, title, onClose, onIndex }: LightboxProps) {
  const prev = () => onIndex((index - 1 + images.length) % images.length)
  const next = () => onIndex((index + 1) % images.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot ${index + 1} of ${images.length}`}
    >
      <button
        onClick={onClose}
        aria-label="Close viewer"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation()
          prev()
        }}
        aria-label="Previous screenshot"
        className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
      >
        <ChevronIcon className="h-6 w-6 rotate-180" />
      </button>

      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <SmartImage
          src={images[index]}
          fallback={screenshotArt(title, index)}
          alt={`${title} screenshot ${index + 1}`}
          className="max-h-[80vh] w-full rounded-xl object-contain shadow-2xl"
        />
        <figcaption className="mt-3 text-center text-sm text-white/70">
          {title} — {index + 1} / {images.length}
        </figcaption>
      </figure>

      <button
        onClick={(e) => {
          e.stopPropagation()
          next()
        }}
        aria-label="Next screenshot"
        className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
      >
        <ChevronIcon className="h-6 w-6" />
      </button>
    </div>
  )
}
