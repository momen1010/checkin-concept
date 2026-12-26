import { useState } from 'react'

/**
 * ItemImage — a dish photo only when we actually have a photo of that dish.
 * الشريعي's own photos have not arrived yet, so an item without one gets a
 * neutral brand tile. A wrong photo (another restaurant's food, another dish)
 * is worse than no photo.
 *
 * A photo fades in over a cream tile as it decodes, and a photo that fails to
 * load falls back to that same tile instead of a broken-image icon.
 */
export default function ItemImage({ src, name, className = '', eager = false }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <span className={`relative block overflow-hidden bg-cream ${className}`}>
        {!loaded && <span aria-hidden className="absolute inset-0 animate-pulse bg-yellow-200/50" />}
        <img
          src={src}
          alt={name || ''}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-3 ease-std ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </span>
    )
  }

  return (
    <span
      className={`flex items-center justify-center bg-cream ${className}`}
      role="img"
      aria-label={name || 'صنف'}
    >
      <img src="/images/logo-mark.png" alt="" aria-hidden className="object-contain opacity-80" style={{ maxHeight: '50%', maxWidth: '50%' }} />
    </span>
  )
}
