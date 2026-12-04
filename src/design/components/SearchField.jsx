/**
 * SearchField — design-system search input (icon + field + clear).
 * Controlled: pass value + onChange.
 */
export default function SearchField({ value, onChange, placeholder = 'دوّر...', className = '', id = 'search' }) {
  return (
    <div className={`relative ${className}`}>
      <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2.2" strokeLinecap="round" aria-hidden
        className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-ink-mute"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-pill border border-line bg-paper py-3 pe-12 ps-5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
      />
    </div>
  )
}
