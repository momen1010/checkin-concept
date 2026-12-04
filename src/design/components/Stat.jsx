/** Stat — one number with a caption, used in the story band. */
export default function Stat({ value, label, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div>
      <div className={`num font-display text-d3 font-extrabold ${dark ? 'text-yellow-400' : 'text-red-600'}`}>
        {value}
      </div>
      <div className={`mt-1 text-b-2 ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>{label}</div>
    </div>
  )
}
