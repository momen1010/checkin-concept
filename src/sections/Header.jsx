import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { site } from '@/config/site.js'

const LINKS = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/menu', label: 'المنيو' },
  { to: '/track', label: 'تتبع الطلب' },
  { to: '/#contact', label: 'تواصل معنا', hash: true },
]

const Icon = ({ children, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
)

/** Wordmark — the brand lockup, one component so every page shares it. */
export function Wordmark({ size = 'sm', className = '' }) {
  const big = size !== 'sm'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/logo-mark.png"
        alt=""
        width="44"
        height="44"
        className={`shrink-0 rounded-full object-cover ring-2 ring-accent/50 ${big ? 'h-14 w-14' : 'h-10 w-10'}`}
      />
      <span className="leading-none">
        <span className={`block font-display font-bold text-ink ${big ? 'text-d2' : 'text-h1'}`}>الشريعي</span>
        <span className="mt-0.5 block text-cap font-semibold tracking-[0.22em] text-accent" dir="ltr">ELSHRE3Y</span>
      </span>
    </span>
  )
}

/**
 * Header — sticky, one row, the cart always in reach.
 * On a phone the links move into a drawer; the cart stays on the bar because
 * it is the one control a hungry visitor looks for.
 */
export default function Header() {
  const { count, setOpen } = useTray()
  const [open, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const cls = ({ isActive }) =>
    `relative px-3 py-2 font-display text-b1 font-bold transition-colors duration-2 ${
      isActive ? 'text-accent after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:bg-accent' : 'text-ink-dim hover:text-ink'
    }`

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-3 ${
        scrolled ? 'border-line bg-canvas/95 backdrop-blur' : 'border-transparent bg-canvas/60 backdrop-blur-sm'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="container-page flex h-[var(--sh-header-h)] items-center justify-between gap-3">
        <Link to="/" aria-label="مطعم الشريعي — الرئيسية" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center lg:flex">
          {LINKS.map((l) =>
            l.hash ? (
              <Link key={l.to} to={l.to} className="px-3 py-2 font-display text-b1 font-bold text-ink-dim transition-colors duration-2 hover:text-ink">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={cls}>{l.label}</NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={`tel:${site.phone}`}
            className="hidden min-h-[44px] items-center gap-2 rounded-pill border border-line px-4 font-display text-b2 font-bold text-ink transition-colors duration-2 hover:border-accent hover:text-accent sm:inline-flex"
            aria-label={`اتصل بالمطعم على ${site.phone}`}
          >
            <Icon size={17}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></Icon>
            <span className="num" dir="ltr">{site.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`افتح الطلب: ${count} صنف`}
            className="relative grid h-11 w-11 place-items-center rounded-pill border border-line text-ink transition-colors duration-2 hover:border-accent hover:text-accent"
          >
            <Icon size={20}>
              <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
            </Icon>
            {count > 0 && (
              <span className="num absolute -top-0.5 -end-0.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-accent px-1 text-cap font-bold text-on-accent">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'اقفل القائمة' : 'افتح القائمة'}
            className="grid h-11 w-11 place-items-center rounded-pill border border-line text-ink transition-colors duration-2 hover:border-accent lg:hidden"
          >
            <Icon size={20}>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </Icon>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="قائمة الموبايل" className="border-t border-line bg-surface lg:hidden">
          <div className="container-page flex flex-col py-2">
            {LINKS.map((l) =>
              l.hash ? (
                <Link key={l.to} to={l.to} onClick={() => setMenu(false)} className="min-h-[48px] rounded-md px-3 py-3 font-display font-bold text-ink">
                  {l.label}
                </Link>
              ) : (
                <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setMenu(false)} className="min-h-[48px] rounded-md px-3 py-3 font-display font-bold text-ink">
                  {l.label}
                </NavLink>
              ),
            )}
            <a
              href={`tel:${site.phone}`}
              className="mt-1 mb-2 flex min-h-[48px] items-center justify-center gap-2 rounded-pill bg-accent px-4 font-display font-bold text-on-accent"
            >
              اطلب تليفون <span className="num" dir="ltr">{site.phone}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
