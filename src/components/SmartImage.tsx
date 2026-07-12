import { useEffect, useState } from 'react'

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Primary source (may be a remote/official URL that can fail). */
  src: string
  /** Generated art shown if the primary source fails to load. */
  fallback: string
}

/**
 * An <img> that transparently swaps to procedurally generated art if the
 * official/remote image fails to load — so official screenshots enrich the UI
 * without ever leaving a broken image if a CDN URL breaks or is offline.
 */
export function SmartImage({ src, fallback, ...rest }: SmartImageProps) {
  const [current, setCurrent] = useState(src)
  useEffect(() => setCurrent(src), [src])
  return (
    <img
      {...rest}
      src={current}
      onError={() => {
        if (current !== fallback) setCurrent(fallback)
      }}
    />
  )
}
