export const egp = (n) =>
  new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(n)

/**
 * PriceTag — one way to show money anywhere on the site.
 * Digits are LTR-isolated and tabular so prices line up in lists and totals.
 * tone: accent (the default, yellow) | ink | muted | brand (for use on yellow)
 */
export default function PriceTag({ value, className = '', size = 'md', tone = 'accent' }) {
  const sizes = { sm: 'text-b2', md: 'text-h3', lg: 'text-h1', xl: 'text-d2' }
  const tones = {
    accent: 'text-accent',
    ink: 'text-ink',
    muted: 'text-ink-mute',
    brand: 'text-brand',
    onAccent: 'text-on-accent',
  }
  return (
    <span
      className={`num inline-flex items-baseline gap-1 font-display font-extrabold leading-none ${sizes[size]} ${tones[tone] || tones.accent} ${className}`}
    >
      {egp(value)}
      <span className="text-[0.72em] font-semibold opacity-85">ج.م</span>
    </span>
  )
}
