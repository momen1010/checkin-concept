import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ItemImage from './ItemImage.jsx'
import PriceTag, { egp } from './PriceTag.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { pickUpsells } from '@/lib/upsell.js'

/**
 * DishSheet — the dish page as a bottom sheet.
 * Photo, name, size, the extras that fit this dish, quantity, one add button.
 * Closes on the handle swipe, the backdrop, Escape, or the close button, and
 * keeps keyboard focus inside while it is open.
 */
export default function DishSheet({ item, menu = [], onClose }) {
  const { addMany } = useTray()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [extras, setExtras] = useState([])
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const reduce = useReducedMotion()
  const open = Boolean(item)

  useEffect(() => {
    if (!open) return
    setSizeIdx(0); setQty(1); setExtras([])
  }, [open, item?.id])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      if (e.key !== 'Tab') return
      const nodes = [...(panelRef.current?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') || [])]
        .filter((n) => !n.disabled && n.offsetParent !== null)
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = before
      if (previous && previous.focus) previous.focus()
    }
  }, [open, onClose])

  const size = item?.sizes?.[sizeIdx]
  const unit = size ? size.price : item?.price || 0
  const addOns = useMemo(
    () => (item ? pickUpsells([{ item, qty: 1 }], menu, 4) : []),
    [item, menu],
  )
  const extrasTotal = extras.reduce((s, e) => s + (Number(e.price) || 0), 0)
  const total = unit * qty + extrasTotal

  const submit = () => {
    if (!item) return
    const line = size
      ? { ...item, id: `${item.id}--${size.label}`, name: `${item.name} (${size.label})`, price: unit }
      : { ...item, price: unit }
    addMany([{ item: line, qty }, ...extras.map((e) => ({ item: e, qty: 1 }))], { open: false })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="dish-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            key="dish-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-sheet-title"
            initial={reduce ? { opacity: 0 } : { y: '100%' }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 36 }}
            drag="y"
            dragDirectionLock
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => { if (info.offset.y > 110 || info.velocity.y > 700) onClose() }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-xl border border-line bg-paper shadow-lg"
          >
            <div className="flex justify-center pb-1 pt-2.5">
              <span aria-hidden className="h-1.5 w-12 rounded-pill bg-line" />
            </div>

            <div className="flex items-start justify-between gap-3 px-5 pb-3">
              <div className="min-w-0">
                <h2 id="dish-sheet-title" className="font-display text-h1 font-extrabold leading-tight">{item?.name}</h2>
                {item?.desc && <p className="mt-1 text-b2 text-ink-soft">{item.desc}</p>}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="اقفل تفاصيل الصنف"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill border border-line bg-paper text-ink-soft transition-colors duration-2 hover:border-ink hover:text-ink"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18"/></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-24">
              <ItemImage src={photoFor(item || {})} name={item?.name} eager className="aspect-[16/10] w-full rounded-lg" />

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-b2 font-semibold text-ink-mute">السعر</span>
                <PriceTag value={unit} size="lg" />
              </div>

              {item?.sizes && (
                <div className="mt-4">
                  <p className="mb-2 text-b2 font-semibold">الحجم</p>
                  <div className={`grid gap-2 ${item.sizes.length > 3 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`} role="radiogroup" aria-label="الحجم">
                    {item.sizes.map((sz, i) => (
                      <button
                        key={sz.label}
                        type="button"
                        role="radio"
                        aria-checked={i === sizeIdx}
                        onClick={() => setSizeIdx(i)}
                        className={`flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-md border-2 px-2 py-2 text-center transition-colors duration-2 ${i === sizeIdx ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-soft hover:border-ink'}`}
                      >
                        <span className="block font-display text-b2 font-bold leading-tight">{sz.label}</span>
                        <span className="num block text-cap leading-tight opacity-80">{egp(sz.price)} ج.م</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {addOns.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-b2 font-semibold">تضيف معاه؟</p>
                  <div className="flex flex-wrap gap-2">
                    {addOns.map((x) => {
                      const on = extras.some((e) => e.id === x.id)
                      return (
                        <button
                          key={x.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setExtras((cur) => (on ? cur.filter((e) => e.id !== x.id) : [...cur, x]))}
                          className={`inline-flex items-center gap-1.5 rounded-pill border-2 px-3 py-1.5 text-cap font-bold transition-colors duration-2 ${on ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-soft hover:border-ink'}`}
                        >
                          {on ? '✓' : '+'} {x.name} <span className="num">{egp(x.price)}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-line bg-cream px-5 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 rounded-pill border border-line bg-paper p-1">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="قلل الكمية" className="flex h-9 w-9 items-center justify-center rounded-pill font-bold transition-colors hover:bg-cream">−</button>
                  <span className="num w-7 text-center font-display font-bold" aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="زود الكمية" className="flex h-9 w-9 items-center justify-center rounded-pill font-bold transition-colors hover:bg-cream">+</button>
                </div>
                <button
                  type="button"
                  onClick={submit}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-pill bg-red-600 px-5 font-display text-b1 font-bold text-white shadow-md transition-all duration-2 ease-std hover:-translate-y-0.5 hover:bg-red-500 active:translate-y-0"
                >
                  أضف للطلب
                  <span className="num rounded-pill bg-white/15 px-2 py-0.5 text-b2">{egp(total)} ج.م</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
