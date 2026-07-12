import { useEffect, useRef } from 'react'
import { CloseIcon } from './icons'

interface ModalProps {
  title?: string
  onClose: () => void
  children: React.ReactNode
  /** widen for detail views */
  wide?: boolean
  labelledBy?: string
}

/**
 * Accessible modal dialog: closes on Escape / backdrop click, traps initial
 * focus, restores focus to the trigger on close, and locks body scroll.
 */
export function Modal({ title, onClose, children, wide, labelledBy }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused.current?.focus?.()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={labelledBy ? undefined : title}
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
        className={
          'relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white text-slate-900 shadow-2xl outline-none ring-1 ring-black/10 dark:bg-slate-900 dark:text-slate-100 dark:ring-white/10 sm:rounded-3xl ' +
          (wide ? 'max-w-3xl' : 'max-w-lg')
        }
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/10 text-slate-700 backdrop-blur transition hover:bg-black/20 active:scale-95 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  )
}
