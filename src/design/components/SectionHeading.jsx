import Reveal from './Reveal.jsx'

/**
 * SectionHeading — the standard section opener: a hairline, a yellow eyebrow,
 * the section title, one line of lead, and (optionally) an action on the far side.
 *
 * The heading is a real <h2> with an id, so the section's aria-labelledby
 * points at something a screen reader can announce.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = 'start',
  className = '',
  action = null,
  children,
}) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'text-center' : ''} ${className}`}>
      <div className={`flex flex-wrap items-end justify-between gap-4 ${center ? 'justify-center' : ''}`}>
        <div className={center ? '' : 'min-w-0'}>
          <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
            <span aria-hidden className="h-px w-8 bg-accent sm:w-12" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 id={id} className="mt-3 text-balance text-d2 font-bold text-ink">{title}</h2>
          {lead && (
            <p className={`mt-2 max-w-xl text-pretty text-b1 text-ink-dim ${center ? 'mx-auto' : ''}`}>
              {lead}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </Reveal>
  )
}
