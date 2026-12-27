import { useState } from 'react'

/**
 * ItemImage — a dish photo, or the brand tile when there is no photo.
 * A photo fades in over the surface as it decodes; a photo that fails to load
 * falls back to the same tile instead of a broken-image icon.
 *
 * priority: the first cards on a page load eagerly, the rest lazily.
 */
export default function ItemImage({
  src,
  name,
  className = '',
  eager = false,
  priority = false,
  ratio = 'aspect-[4/3]',
  imgClassName = '',
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const fast = eager || priority

  if (src && !failed) {
    return (
      <span className={`relative block overflow-hidden bg-surface-soft ${ratio} ${className}`}>
        {!loaded && <span aria-hidden className="absolute inset-0 animate-pulse bg-surface" />}
        <img
          src={src}
          alt={name || ''}
          loading={fast ? 'eager' : 'lazy'}
          fetchPriority={fast ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-3 ease-std ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      </span>
    )
  }

  return (
    <span
      className={`grid place-items-center bg-surface-soft ${ratio} ${className}`}
      role="img"
      aria-label={name ? `صورة ${name}` : 'صنف'}
    >
      <img
        src="/images/logo-mark.png"
        alt=""
        aria-hidden
        className="max-h-1/2 max-w-1/2 object-contain opacity-70"
        style={{ maxHeight: '45%', maxWidth: '45%' }}
      />
    </span>
  )
}
