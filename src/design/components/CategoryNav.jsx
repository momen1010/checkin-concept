import { useEffect, useRef, useState } from 'react'
import { num } from '@/lib/format.js'

/**
 * CategoryNav — the sticky chip row over the menu, with scroll-spy.
 *
 * Every section carries id = category id, so a chip can scroll to it, a hash
 * link can deep-link to it, and the observer can tell which one you are in.
 * The chip row scrolls itself sideways to keep the active chip visible; it
 * never scrolls the page to do it.
 */
export default function CategoryNav({ categories }) {
  const [active, setActive] = useState(categories[0]?.id)
  const [stuck, setStuck] = useState(false)
  const chips = useRef({})
  const list = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    setActive((a) => (categories.some((c) => c.id === a) ? a : categories[0]?.id))
  }, [categories])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    categories.forEach((c) => { const el = document.getElementById(c.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [categories])

  // true once the bar is pinned under the header, so it can carry a shadow
  useEffect(() => {
    const el = nav.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const sentinel = document.createElement('div')
    sentinel.setAttribute('aria-hidden', 'true')
    el.parentNode.insertBefore(sentinel, el)
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' })
    io.observe(sentinel)
    return () => { io.disconnect(); sentinel.remove() }
  }, [])

  useEffect(() => {
    const ul = list.current
    const el = chips.current[active]
    if (!ul || !el) return
    const left = el.offsetLeft - ul.clientWidth / 2 + el.offsetWidth / 2
    ul.scrollTo({ left, behavior: 'smooth' })
  }, [active])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  if (!categories?.length) return null

  return (
    <nav
      ref={nav}
      aria-label="أقسام المنيو"
      className={`sticky top-[var(--sh-header-h)] z-30 border-b border-line bg-canvas/95 backdrop-blur transition-shadow duration-2 ${
        stuck ? 'shadow-[0_12px_24px_-20px_rgba(60,1,4,1)]' : ''
      }`}
    >
      <ul ref={list} className="container-page no-scrollbar flex gap-2 overflow-x-auto py-2.5">
        {categories.map((c) => {
          const on = active === c.id
          return (
            <li key={c.id} className="shrink-0">
              <button
                type="button"
                ref={(el) => { chips.current[c.id] = el }}
                onClick={() => go(c.id)}
                aria-current={on ? 'true' : undefined}
                className={`flex min-h-[40px] items-center gap-1.5 rounded-pill px-4 text-b2 font-bold transition-colors duration-2 ${
                  on ? 'bg-accent text-on-accent' : 'border border-line text-ink-dim hover:border-accent hover:text-ink'
                }`}
              >
                {c.name}
                {typeof c.count === 'number' && (
                  <span className={`num text-cap font-semibold ${on ? 'text-on-accent/80' : 'text-ink-mute'}`}>{num(c.count)}</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
