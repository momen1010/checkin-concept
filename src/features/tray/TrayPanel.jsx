import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PriceTag, { egp } from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import { db } from '@/lib/firebase.js'
import { useTray } from './TrayContext.jsx'

/** TrayPanel — the slide-over order summary. Demo only: no real checkout. */
export default function TrayPanel() {
  const { open, setOpen, list, total, add, dec, remove, clear } = useTray()
  const [copied, setCopied] = useState(false)
  const [orderState, setOrderState] = useState({ status: 'idle', id: null })
  const closeBtn = useRef(null)

  // Demo order: writes the tray to Firestore `orders` when Firebase is connected.
  const sendOrder = async () => {
    if (!db || orderState.status === 'sending') return
    setOrderState({ status: 'sending', id: null })
    try {
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')
      const ref = await addDoc(collection(db, 'orders'), {
        lines: list.map(({ item, qty }) => ({ id: item.id, name: item.name, price: item.price, qty })),
        total,
        demo: true,
        createdAt: serverTimestamp(),
      })
      setOrderState({ status: 'sent', id: ref.id })
    } catch {
      setOrderState({ status: 'error', id: null })
    }
  }

  useEffect(() => {
    if (!open) return undefined
    closeBtn.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, setOpen])

  const copyOrder = async () => {
    const lines = list.map(({ item, qty }) => `• ${item.name} ×${qty} — ${egp(item.price * qty)} ج.م`)
    const text = `طلبي من تشك-إن:\n${lines.join('\n')}\nالإجمالي: ${egp(total)} ج.م`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable: demo site, fine */ }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <motion.aside
            role="dialog" aria-modal="true" aria-label="طلبك"
            initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 start-0 z-50 flex w-[min(100vw,26rem)] flex-col bg-cream shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-h1 font-extrabold">طلبك</h2>
              <button
                ref={closeBtn}
                onClick={() => setOpen(false)}
                aria-label="اقفل الطلب"
                className="flex h-10 w-10 items-center justify-center rounded-pill border border-line bg-paper transition-colors duration-2 hover:border-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {list.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span aria-hidden>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-ink-mute"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M7 12a5 5 0 0 1 10 0"/><path d="M12 7V5"/><path d="M10 4h4"/></svg>
                  </span>
                  <p className="text-b1 text-ink-soft">الطلب فاضي. ضيف حاجة مقرمشة من المنيو.</p>
                  <Button variant="outline" size="sm" onClick={() => setOpen(false)}>ارجع للمنيو</Button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {list.map(({ item, qty }) => (
                    <li key={item.id} className="flex items-center gap-3 rounded-lg border border-line bg-paper p-3">
                      <img src={item.img} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-display text-b1 font-bold">{item.name}</div>
                        <PriceTag value={item.price} size="sm" className="text-ink-mute" />
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => dec(item.id)} aria-label="قلل" className="flex h-8 w-8 items-center justify-center rounded-pill border border-line bg-paper font-bold transition-colors hover:border-ink">−</button>
                        <span className="num w-6 text-center font-display font-bold">{qty}</span>
                        <button onClick={() => add(item)} aria-label="زود" className="flex h-8 w-8 items-center justify-center rounded-pill border border-line bg-paper font-bold transition-colors hover:border-ink">+</button>
                      </div>
                      <button onClick={() => remove(item.id)} aria-label={`شيل ${item.name}`} className="text-ink-mute transition-colors hover:text-red-600">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {list.length > 0 && (
              <div className="border-t border-line px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-b1 text-ink-soft">الإجمالي</span>
                  <PriceTag value={total} size="lg" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {db ? (
                    <Button variant="yellow" onClick={sendOrder} disabled={orderState.status === 'sending'}>
                      {orderState.status === 'sending' ? 'بيتبعت…' : 'ابعت الطلب (تجريبي)'}
                    </Button>
                  ) : (
                    <Button variant="yellow" onClick={copyOrder}>{copied ? 'اتنسخ ✓' : 'انسخ الطلب'}</Button>
                  )}
                  <Button variant="ghost" size="md" onClick={clear} className="border border-line">فضّي الطلب</Button>
                </div>
                {db && (
                  <button type="button" onClick={copyOrder} className="mt-2 w-full text-center text-cap font-semibold text-ink-mute underline decoration-dotted underline-offset-4 hover:text-ink">
                    {copied ? 'اتنسخ ✓' : 'أو انسخ الطلب نص'}
                  </button>
                )}
                {orderState.status === 'sent' && (
                  <p className="mt-3 rounded-md border border-green-700/30 bg-green-50 px-3 py-2 text-center text-b2 font-semibold text-green-800" role="status">
                    وصل الطلب التجريبي للسيستم. رقم الأوردر: <span className="num">{orderState.id.slice(0, 6)}</span>
                  </p>
                )}
                {orderState.status === 'error' && (
                  <p className="mt-3 text-center text-cap font-semibold text-red-600" role="alert">
                    الطلب ما وصلش — جرّب تاني.
                  </p>
                )}
                <p className="mt-3 text-center text-cap text-ink-mute">
                  موقع تجريبي (Concept) — الطلب بيتسجل كعرض فقط، مش بيتنفذ في المطعم.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
