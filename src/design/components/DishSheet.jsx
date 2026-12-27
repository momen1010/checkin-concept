import { useEffect, useMemo, useRef, useState } from 'react'
import ItemImage from './ItemImage.jsx'
import PriceTag, { egp } from './PriceTag.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { pickUpsells } from '@/lib/upsell.js'

const LIMIT = 20

/**
 * DishSheet — the dish as a dialog.
 * Photo, name, size, the extras that fit this dish, quantity, and one add
 * button whose label carries the total you are about to add.
 *
 * Built on <dialog> so Escape, the backdrop and the focus trap are the
 * browser's own, not a hand-rolled key handler.
 */
export default function DishSheet({ item, menu = [], onClose }) {
  const { addMany } = useTray()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [extras, setExtras] = useState([])
  const ref = useRef(null)
  const closeRef = useRef(null)
  const open = Boolean(item)

  useEffect(() => {
    setSizeIdx(0); setQty(1); setExtras([])
  }, [item?.id])

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open && !dlg.open) {
      dlg.showModal()
      closeRef.current?.focus()
      document.body.style.overflow = 'hidden'
    }
    if (!open && dlg.open) dlg.close()
    return () => { document.body.style.overflow = '' }
  }, [open])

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
    <dialog
      ref={ref}
      className="sh-modal"
      aria-labelledby="dish-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      {item && (
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-start justify-between gap-3 p-4 pb-3">
            <div className="min-w-0">
              <h2 id="dish-title" className="font-display text-h1 font-bold leading-tight text-ink">{item.name}</h2>
              {item.desc && <p className="mt-1 text-b2 text-ink-dim">{item.desc}</p>}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="اقفل تفاصيل الصنف"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-pill border border-line text-ink-dim transition-colors duration-2 hover:border-accent hover:text-accent"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
            <ItemImage src={photoFor(item)} name="" ratio="aspect-[4/3]" className="rounded-lg" eager />

            {item.sizes?.length > 0 && (
              <fieldset className="mt-4">
                <legend className="mb-2 text-b2 font-bold text-ink">الحجم</legend>
                <div className={`grid gap-2 ${item.sizes.length > 3 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
                  {item.sizes.map((sz, i) => {
                    const on = i === sizeIdx
                    return (
                      <button
                        key={sz.label}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSizeIdx(i)}
                        className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-md border px-2 py-2 transition-colors duration-1 ${
                          on ? 'border-accent bg-accent/15' : 'border-line hover:border-ink/40'
                        }`}
                      >
                        <span className="font-display text-b2 font-bold text-ink">{sz.label}</span>
                        <span className={`num text-cap ${on ? 'text-accent' : 'text-ink-mute'}`}>{egp(sz.price)} ج.م</span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            )}

            {addOns.length > 0 && (
              <fieldset className="mt-5">
                <legend className="mb-2 text-b2 font-bold text-ink">
                  تضيف معاه؟ <span className="font-normal text-ink-mute">(اختياري)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {addOns.map((x) => {
                    const on = extras.some((e) => e.id === x.id)
                    return (
                      <button
                        key={x.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setExtras((cur) => (on ? cur.filter((e) => e.id !== x.id) : [...cur, x]))}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-pill border px-3 text-cap font-bold transition-colors duration-1 ${
                          on ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink-dim hover:border-accent'
                        }`}
                      >
                        <span aria-hidden>{on ? '✓' : '+'}</span>
                        {x.name}
                        <span className="num opacity-80">{egp(x.price)}</span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <p className="mt-4 text-cap text-ink-faint">الصور توضيحية لنوع الأطباق.</p>
          </div>

          <div
            className="flex items-center gap-3 border-t border-line bg-surface-soft p-3"
            style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          >
            <div className="flex shrink-0 items-center rounded-pill border border-line bg-inset">
              <button
                type="button"
                aria-label="قلل الكمية"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-11 w-10 place-items-center rounded-pill text-xl leading-none text-ink-dim hover:text-accent"
              >
                −
              </button>
              <span className="num w-7 text-center font-display font-bold text-ink" aria-live="polite">{qty}</span>
              <button
                type="button"
                aria-label="زود الكمية"
                disabled={qty >= LIMIT}
                onClick={() => setQty((q) => Math.min(LIMIT, q + 1))}
                className="grid h-11 w-10 place-items-center rounded-pill text-xl leading-none text-ink-dim hover:text-accent disabled:opacity-40"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={submit}
              className="flex min-h-[48px] flex-1 items-center justify-between gap-2 rounded-pill bg-accent px-4 font-display font-bold text-on-accent transition-colors duration-1 hover:bg-accent-hot"
            >
              <span>أضف للطلب</span>
              <span className="num text-b2 font-semibold">{egp(total)} ج.م</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
