/** Badge — small inline label. tones: accent | brand | ink | soft | good */
const tones = {
  accent: 'bg-accent text-on-accent',
  brand: 'bg-brand text-ink',
  ink: 'bg-ink text-on-accent',
  soft: 'bg-surface-soft text-ink-dim border border-line',
  good: 'bg-emerald-600 text-white',
}

export default function Badge({ tone = 'accent', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-cap font-bold leading-none ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
