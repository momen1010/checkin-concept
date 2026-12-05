/** Badge — small inline label. tones: red | yellow | ink | soft | green */
const tones = {
  red: 'bg-red-600 text-white',
  yellow: 'bg-yellow-400 text-ink',
  ink: 'bg-ink text-cream',
  soft: 'bg-cream text-ink-soft border border-line',
  green: 'bg-green-600 text-white',
}

export default function Badge({ tone = 'red', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-cap font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
