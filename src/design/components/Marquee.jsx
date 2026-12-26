/**
 * Marquee — the ticker band. The row is duplicated so the loop is seamless;
 * hover pauses it, reduced-motion stops it.
 */
export default function Marquee({ items, className = '', sepClassName = 'text-red-600' }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={`${t}-${i}`} className="flex items-center gap-6 px-6 font-display text-h2 font-extrabold">
          {t}
          <span aria-hidden className={sepClassName}>✱</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`ci-marquee overflow-hidden ${className}`} aria-hidden>
      <div className="ci-marquee__track">
        {row}
        {row}
      </div>
    </div>
  )
}
