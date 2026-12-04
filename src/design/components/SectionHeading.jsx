import Reveal from './Reveal.jsx'

/**
 * SectionHeading — eyebrow + title + lead, the standard section opener.
 * tone: light (on cream) | dark (on red/ink)
 */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'light',
  align = 'start',
  className = '',
  children,
}) {
  const dark = tone === 'dark'
  return (
    <Reveal className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className={`h-px w-8 ${dark ? 'bg-yellow-400' : 'bg-red-600'}`} aria-hidden />
        <span className={`eyebrow ${dark ? '!text-yellow-400' : ''}`}>{eyebrow}</span>
      </div>
      <h2 className={`mt-4 text-d3 text-balance ${dark ? 'text-cream' : 'text-ink'}`}>{title}</h2>
      {lead && (
        <p className={`mt-4 max-w-xl text-b-1 text-pretty ${dark ? 'text-cream/75' : 'text-ink-soft'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {lead}
        </p>
      )}
      {children}
    </Reveal>
  )
}
