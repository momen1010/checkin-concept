/** Tabs — pill row used for menu categories. Keyboard: arrows + Home/End. */
export default function Tabs({ items, value, onChange, className = '' }) {
  const onKeyDown = (e) => {
    const i = items.findIndex((it) => it.id === value)
    let next = null
    if (e.key === 'ArrowLeft') next = (i + 1) % items.length
    if (e.key === 'ArrowRight') next = (i - 1 + items.length) % items.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = items.length - 1
    if (next === null) return
    e.preventDefault()
    onChange(items[next].id)
  }

  return (
    <div
      role="tablist"
      aria-label="أقسام المنيو"
      onKeyDown={onKeyDown}
      className={`flex gap-2 overflow-x-auto no-scrollbar ${className}`}
    >
      {items.map((it) => {
        const active = it.id === value
        return (
          <button
            key={it.id}
            role="tab"
            id={`tab-${it.id}`}
            aria-selected={active}
            aria-controls={`panel-${it.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(it.id)}
            className={`h-11 shrink-0 rounded-pill border-2 px-5 font-display font-bold text-b2 transition-all duration-2 ease-std ${
              active
                ? 'border-ink bg-accent text-on-accent shadow-sticker'
                : 'border-line bg-paper text-ink-soft hover:border-ink/40 hover:text-ink'
            }`}
          >
            {it.name}
          </button>
        )
      })}
    </div>
  )
}
