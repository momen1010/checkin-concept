/**
 * ItemImage — a dish photo only when we actually have a photo of that dish.
 * الشريعي's own photos have not arrived yet, so an item without one gets a
 * neutral brand tile. A wrong photo (another restaurant's food, another dish)
 * is worse than no photo.
 */
export default function ItemImage({ src, name, className = '' }) {
  if (src) {
    return <img src={src} alt={name || ''} loading="lazy" className={`object-cover ${className}`} />
  }
  return (
    <div
      className={`flex items-center justify-center bg-cream ${className}`}
      role="img"
      aria-label={name || 'صنف'}
    >
      <img src="/images/logo-mark.png" alt="" aria-hidden className="max-h-1/2 max-w-1/2 object-contain opacity-80" style={{ maxHeight: '50%', maxWidth: '50%' }} />
    </div>
  )
}
