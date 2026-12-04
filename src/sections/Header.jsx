import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { site } from '@/config/site.js'

const LINKS = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/menu', label: 'المنيو' },
  ...(site.demo ? [{ to: '/design', label: 'نظام التصميم' }] : []),
]

/** Wordmark — the brand lockup, one component so every page shares it. */
export function Wordmark({ onDark = false, className = '' }) {
  return (
    <Link to="/" aria-label="تشك-إن — الرئيسية" className={`group inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-sm transition-transform duration-2 ease-std group-hover:rotate-6">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 12h13" /><path d="M13 6l6 6-6 6" />
        </svg>
      </span>
      <span className={`font-display text-h1 font-extrabold leading-none ${onDark ? 'text-cream' : 'text-ink'}`}>
        تشك<span className="text-red-600">-</span>إن
        <span className="block text-cap font-body font-semibold tracking-[0.22em] text-ink-mute" dir="ltr">CHECK-IN</span>
      </span>
    </Link>
  )
}

export default function Header() {
  const { count, setOpen } = useTray()
  const [open, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const itemCls = ({ isActive }) =>
    `link-underline px-1 py-2 font-display text-b1 font-bold ${isActive ? 'text-red-600' : 'text-ink-soft hover:text-ink'}`

  return (
    <header className={`sticky top-0 z-40 border-b bg-cream/95 backdrop-blur transition-all duration-2 ${scrolled ? 'border-line shadow-sm' : 'border-transparent'}`}>
      <div className="shell flex h-[var(--ci-header)] items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={itemCls}>{l.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            aria-label={`افتح الطلب، فيه ${count} صنف`}
            className="relative flex h-11 w-11 items-center justify-center rounded-pill border-2 border-ink bg-paper shadow-sticker transition-all duration-2 hover:-translate-y-0.5"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6L5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" />
            </svg>
            {count > 0 && (
              <span className="num absolute -top-1.5 -end-1.5 flex h-6 min-w-6 items-center justify-center rounded-pill bg-red-600 px-1 text-cap font-bold text-white">{count}</span>
            )}
          </button>
          <button
            onClick={() => setMenu(!open)}
            aria-expanded={open}
            aria-label={open ? 'اقفل القايمة' : 'افتح القايمة'}
            className="flex h-11 w-11 items-center justify-center rounded-pill border border-line bg-paper md:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="قايمة الموبايل" className="border-t border-line bg-cream md:hidden">
          <div className="shell flex flex-col py-3">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMenu(false)} className={itemCls}>{l.label}</NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
