import { useEffect, useState } from 'react'
import Button from '@/design/components/Button.jsx'
import { useTray } from '@/features/tray/TrayContext.jsx'

/**
 * InstallPrompt — the "add to home screen" offer.
 * It waits until the visitor has actually scrolled past the first screen, docks
 * to the bottom edge, and a dismissal keeps it away for a week. It never shows
 * while the order bar is docked in the same place.
 */
const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const STORE_KEY = 'elshre3y-install-dismissed-at'

export default function InstallPrompt() {
  const [evt, setEvt] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useTray()

  useEffect(() => {
    let dismissedAt = 0
    try { dismissedAt = Number(localStorage.getItem(STORE_KEY) || 0) } catch { /* private mode */ }
    if (dismissedAt && Date.now() - dismissedAt < WEEK_MS) return undefined

    const onPrompt = (e) => { e.preventDefault(); setEvt(e) }
    const onInstalled = () => {
      try { localStorage.setItem(STORE_KEY, String(Date.now())) } catch { /* ignore */ }
      setEvt(null)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  // only once the visitor is down by the footer: a meaningful scroll, and a spot
  // where the bar cannot land on a photo or a menu card
  useEffect(() => {
    if (!evt) return undefined
    const onScroll = () => {
      const doc = document.documentElement
      const fromBottom = doc.scrollHeight - (window.scrollY + window.innerHeight)
      if (window.scrollY > Math.max(window.innerHeight, 640) && fromBottom < window.innerHeight * 1.1) {
        setScrolled(true)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [evt])

  const shown = scrolled && Boolean(evt) && count === 0

  // reserve the strip it occupies so nothing at the end of the page sits under it
  useEffect(() => {
    if (!shown) return undefined
    const before = document.body.style.paddingBottom
    document.body.style.paddingBottom = 'calc(5rem + env(safe-area-inset-bottom, 0px))'
    return () => { document.body.style.paddingBottom = before }
  }, [shown])

  if (!shown) return null

  const dismiss = () => {
    setScrolled(false)
    try { localStorage.setItem(STORE_KEY, String(Date.now())) } catch { /* ignore */ }
  }

  const install = async () => {
    try {
      await evt.prompt()
      await evt.userChoice
    } catch { /* the visitor closed the browser sheet */ }
    dismiss()
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-ink bg-paper px-4 py-2.5 shadow-lg">
      <div className="mx-auto flex max-w-shell items-center gap-3">
        <img src="/images/icon-192.png" alt="" width="40" height="40" className="h-10 w-10 shrink-0 rounded-md" />
        <p className="min-w-0 flex-1 text-cap font-semibold leading-snug text-ink-soft sm:text-b2">
          ثبّت الشريعي على موبايلك — بيفتح بنقرة وأسرع من المتصفح.
        </p>
        <Button size="sm" onClick={install}>ثبّت</Button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="اقفل الرسالة"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-line text-ink-soft transition-colors duration-2 hover:border-ink hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
