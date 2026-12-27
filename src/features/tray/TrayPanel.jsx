import { useEffect, useMemo, useRef, useState } from 'react'
import PriceTag, { egp } from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import ItemImage from '@/design/components/ItemImage.jsx'
import { db } from '@/lib/firebase.js'
import { site } from '@/config/site.js'
import { branches } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'
import { pickUpsells } from '@/lib/upsell.js'
import { photoFor } from '@/data/foodPhotos.js'
import { newOrderCode, phoneHash } from '@/lib/codes.js'
import AlsoOrdered from '@/components/AlsoOrdered.jsx'
import { num } from '@/lib/format.js'
import { useTray } from './TrayContext.jsx'

const inputCls =
  'w-full min-h-[48px] rounded-md border border-line bg-surface-soft px-4 text-b1 text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none'

const LAST_KEY = 'checkin-last-order'

/**
 * TrayPanel — the order drawer.
 * It is a receipt, not a second menu: divided rows, a compact stepper, the
 * line total on the row, then subtotal, delivery and the total — and the
 * total sits inside the button that commits it.
 *
 * Steps: cart → details → done. The order is written to Firestore (when it is
 * configured) so the restaurant's dashboard sees it, and the same text can be
 * sent on WhatsApp as a second channel.
 */
export default function TrayPanel() {
  const { open, setOpen, list, total, add, addMany, dec, remove, clear } = useTray()
  const [step, setStep] = useState('cart')
  const [mode, setMode] = useState('delivery')
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '', branch: branches[0]?.name || '' })
  const [trackCode, setTrackCode] = useState(null)
  const [lastOrder, setLastOrder] = useState(null)
  const [orderState, setOrderState] = useState({ status: 'idle', id: null })
  const [copied, setCopied] = useState(false)
  const dlgRef = useRef(null)
  const closeRef = useRef(null)

  const deliveryFee = mode === 'delivery' && list.length ? site.deliveryFee || 0 : 0
  const grandTotal = total + deliveryFee
  const { items: menu } = useMenu()
  const upsells = useMemo(() => pickUpsells(list, menu), [list, menu])

  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return undefined
    if (open && !dlg.open) {
      dlg.showModal()
      closeRef.current?.focus()
      document.body.style.overflow = 'hidden'
    }
    if (!open && dlg.open) dlg.close()
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (open) return
    setStep('cart')
    setOrderState({ status: 'idle', id: null })
    setTrackCode(null)
  }, [open])

  // the last order this browser sent, kept on the device only, for a one-tap reorder
  useEffect(() => {
    if (!open) return
    try {
      const parsed = JSON.parse(localStorage.getItem(LAST_KEY) || 'null')
      setLastOrder(Array.isArray(parsed?.lines) && parsed.lines.length ? parsed.lines : null)
    } catch { setLastOrder(null) }
  }, [open])

  const reorder = () => {
    if (!lastOrder?.length) return
    const byId = new Map(menu.map((i) => [i.id, i]))
    const entries = lastOrder
      .map((l) => ({ item: byId.get(l.id) || l, qty: Math.max(1, Number(l.qty) || 1) }))
      .filter((e) => e.item && e.item.name && e.item.price != null)
    if (entries.length) addMany(entries)
  }

  const trackLink = trackCode
    ? `${typeof window !== 'undefined' ? window.location.origin : site.url}/track?code=${trackCode}`
    : ''

  const orderText = () =>
    `طلب من موقع مطعم الشريعي${orderState.id ? ` — رقم ${orderState.id.slice(0, 6)}` : ''}\n` +
    list.map(({ item, qty }) => `• ${item.name} ×${qty} — ${egp(item.price * qty)} ج.م`).join('\n') +
    `\nالمجموع: ${egp(total)} ج.م` +
    (mode === 'delivery' ? `\nالتوصيل: ${egp(deliveryFee)} ج.م` : '\nاستلام من الفرع') +
    `\nالإجمالي: ${egp(grandTotal)} ج.م` +
    (form.branch ? `\nالفرع: ${form.branch}` : '') +
    (trackCode ? `\nرقم المتابعة: ${trackCode}` : '') +
    (form.name ? `\nالاسم: ${form.name}` : '') +
    (form.phone ? `\nالموبايل: ${form.phone}` : '') +
    (mode === 'delivery' && form.address ? `\nالعنوان: ${form.address}` : '') +
    (form.notes ? `\nملاحظات: ${form.notes}` : '') +
    (trackLink ? `\n\nشوف طلبك وصل فين:\n${trackLink}` : '')

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText())
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  const submitOrder = async () => {
    if (!db || orderState.status === 'sending') return
    setOrderState({ status: 'sending', id: null })
    try {
      const { collection, addDoc, doc, setDoc, serverTimestamp } = await import('firebase/firestore')
      const code = newOrderCode(8)
      const hashed = await phoneHash(form.phone)
      const ref = await addDoc(collection(db, 'orders'), {
        lines: list.map(({ item, qty }) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          qty,
          ...(item.offerId ? { offerId: item.offerId } : {}),
          ...(item.oldPrice ? { oldPrice: item.oldPrice } : {}),
        })),
        subtotal: total,
        deliveryFee,
        total: grandTotal,
        mode,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: mode === 'delivery' ? form.address.trim() : '',
          notes: form.notes.trim(),
          branch: form.branch,
        },
        trackCode: code,
        status: 'new',
        createdAt: serverTimestamp(),
      })
      // only a hash of the phone is stored: the lookup itself runs on the server
      await setDoc(doc(db, 'track', code), {
        status: 'new',
        phoneHash: hashed,
        orderId: ref.id,
        updatedAt: serverTimestamp(),
      })
      try {
        localStorage.setItem(LAST_KEY, JSON.stringify({
          savedAt: Date.now(),
          lines: list.map(({ item, qty }) => ({ id: item.id, name: item.name, price: item.price, qty })),
        }))
      } catch { /* storage full or blocked */ }
      setTrackCode(code)
      setOrderState({ status: 'sent', id: ref.id })
      setStep('done')
    } catch {
      setOrderState({ status: 'error', id: null })
    }
  }

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderText())}`
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const formValid =
    form.name.trim().length >= 2 &&
    /^[0-9+\s-]{8,}$/.test(form.phone.trim()) &&
    (mode === 'pickup' || form.address.trim().length >= 5)

  const close = () => setOpen(false)

  const Row = ({ label, value, hint }) => (
    <div className="flex items-baseline justify-between gap-3 text-b2 text-ink-dim">
      <span>
        {label}
        {hint && <span className="ms-1.5 text-cap text-ink-faint">{hint}</span>}
      </span>
      <span>{value}</span>
    </div>
  )

  return (
    <dialog
      ref={dlgRef}
      className="sh-drawer"
      aria-labelledby="tray-title"
      onClose={close}
      onClick={(e) => { if (e.target === dlgRef.current) close() }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 id="tray-title" className="flex items-center gap-2 font-display text-h1 font-bold text-ink">
            {step === 'done' ? 'تم الطلب' : step === 'form' ? 'بيانات الطلب' : 'سلتك'}
            {step === 'cart' && list.length > 0 && (
              <span className="num rounded-pill bg-accent px-2 py-0.5 text-cap font-bold text-on-accent">{num(list.length)}</span>
            )}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="اقفل الطلب"
            className="grid h-10 w-10 place-items-center rounded-pill border border-line text-ink-dim transition-colors duration-2 hover:border-accent hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4">
          {list.length === 0 && step !== 'done' ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-pill bg-accent/10 text-accent" aria-hidden>
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
                </svg>
              </span>
              <p className="font-display text-h2 font-bold text-ink">السلة فاضية</p>
              <p className="max-w-[24ch] text-b2 text-ink-mute">ابدأ من المنيو، وكل اللي يعجبك هيستناك هنا.</p>
              <Button size="sm" onClick={close} to="/menu">تصفح المنيو</Button>
            </div>
          ) : step === 'done' ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-pill bg-emerald-600 text-white" aria-hidden>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6" /></svg>
              </span>
              <h3 className="font-display text-h1 font-bold text-ink">طلبك وصل للمطعم</h3>
              <p className="text-b1 text-ink-dim">
                رقم المتابعة: <span className="num font-bold text-accent" dir="ltr">{trackCode}</span>
                <br />
                تابع حالة طلبك من صفحة{' '}
                <a href={`/track?code=${trackCode}`} className="font-semibold text-accent underline decoration-dotted underline-offset-4">تتبع الطلب</a>{' '}
                برقم المتابعة ورقم موبايلك.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button href={waLink} size="md" target="_blank" rel="noreferrer">ابعت الطلب واتساب كمان</Button>
                <Button variant="outline" size="md" onClick={() => { clear(); close() }}>تمام</Button>
              </div>
            </div>
          ) : (
            <>
              {step === 'cart' && (
                <>
                  {lastOrder?.length > 0 && (
                    <button
                      type="button"
                      onClick={reorder}
                      className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-dashed border-line px-4 py-3 text-start transition-colors duration-2 hover:border-accent"
                    >
                      <span>
                        <span className="block font-display text-b1 font-bold text-ink">اطلب نفس الطلب تاني</span>
                        <span className="block text-cap text-ink-mute">{num(lastOrder.length)} صنف من آخر طلب ليك</span>
                      </span>
                      <span className="shrink-0 rounded-pill bg-accent px-3 py-1.5 text-cap font-bold text-on-accent">زوّده</span>
                    </button>
                  )}

                  <ul className="divide-y divide-line-soft">
                    {list.map(({ item, qty }) => (
                      <li key={item.id} className="flex gap-3 py-3.5">
                        <ItemImage src={photoFor(item)} name="" ratio="aspect-square" className="h-16 w-16 shrink-0 rounded-md" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="line-clamp-2 font-display text-b1 font-bold leading-snug text-ink">{item.name}</p>
                            <button
                              type="button"
                              onClick={() => remove(item.id)}
                              aria-label={`احذف ${item.name}`}
                              className="-me-1.5 grid h-8 w-8 shrink-0 place-items-center rounded-pill text-ink-faint transition-colors duration-1 hover:bg-accent/15 hover:text-accent"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
                              </svg>
                            </button>
                          </div>
                          {item.oldPrice ? (
                            <p className="num mt-0.5 text-cap text-ink-faint line-through">{egp(item.oldPrice)} ج.م</p>
                          ) : null}
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center rounded-pill border border-line bg-inset">
                              <button type="button" aria-label={`قلل ${item.name}`} onClick={() => dec(item.id)}
                                className="grid h-9 w-9 place-items-center rounded-pill text-lg leading-none text-ink-dim hover:text-accent">−</button>
                              <span className="num w-7 text-center text-b2 font-bold text-ink" aria-live="polite">{num(qty)}</span>
                              <button type="button" aria-label={`زود ${item.name}`} onClick={() => add(item, { open: false })}
                                className="grid h-9 w-9 place-items-center rounded-pill text-lg leading-none text-ink-dim hover:text-accent">+</button>
                            </div>
                            <PriceTag value={item.price * qty} size="md" />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {upsells.length > 0 && (
                    <div className="my-3 rounded-lg border border-dashed border-line p-3">
                      <p className="mb-2 text-cap font-bold text-ink-mute">تنساش تضيف؟</p>
                      <div className="flex flex-wrap gap-2">
                        {upsells.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => add(u, { open: false })}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-pill border border-line px-3 text-cap font-bold text-ink-dim transition-colors duration-2 hover:border-accent hover:text-accent"
                          >
                            <span aria-hidden>+</span> {u.name}
                            <span className="num">{egp(u.price)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <AlsoOrdered list={list} menu={menu} onAdd={(i) => add(i, { open: false })} />
                </>
              )}

              {step === 'form' && (
                <div className="space-y-3 py-4">
                  <div>
                    <label htmlFor="ord-name" className="mb-1 block text-b2 font-bold text-ink">الاسم</label>
                    <input id="ord-name" className={inputCls} value={form.name} onChange={set('name')} placeholder="اسمك" autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="ord-phone" className="mb-1 block text-b2 font-bold text-ink">رقم الموبايل</label>
                    <input id="ord-phone" className={inputCls} value={form.phone} onChange={set('phone')} placeholder="01xxxxxxxxx" inputMode="tel" autoComplete="tel" dir="ltr" />
                  </div>
                  {mode === 'delivery' && (
                    <div>
                      <label htmlFor="ord-address" className="mb-1 block text-b2 font-bold text-ink">العنوان بالتفصيل</label>
                      <input id="ord-address" className={inputCls} value={form.address} onChange={set('address')} placeholder="الشارع، رقم العمارة، الدور، علامة مميزة" autoComplete="street-address" />
                    </div>
                  )}
                  <div>
                    <span className="mb-1 block text-b2 font-bold text-ink">الفرع</span>
                    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="الفرع">
                      {branches.map((b) => (
                        <button
                          key={b.name}
                          type="button"
                          role="radio"
                          aria-checked={form.branch === b.name}
                          onClick={() => setForm((f) => ({ ...f, branch: b.name }))}
                          className={`min-h-[44px] rounded-md border px-3 text-b2 font-bold transition-colors duration-2 ${
                            form.branch === b.name ? 'border-accent bg-accent text-on-accent' : 'border-line text-ink-dim hover:border-accent'
                          }`}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ord-notes" className="mb-1 block text-b2 font-bold text-ink">ملاحظات (اختياري)</label>
                    <input id="ord-notes" className={inputCls} value={form.notes} onChange={set('notes')} placeholder="من غير مخلل، صوص زيادة…" />
                  </div>
                  {orderState.status === 'error' && (
                    <p className="text-center text-cap font-semibold text-accent" role="alert">
                      الطلب ما وصلش — جرّب تاني، أو ابعته واتساب.
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {list.length > 0 && step !== 'done' && (
          <div
            className="space-y-3 border-t border-line bg-surface-soft p-4"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="grid grid-cols-2 gap-1 rounded-pill bg-inset p-1" role="group" aria-label="نوع الطلب">
              {[['delivery', 'توصيل'], ['pickup', 'استلام من الفرع']].map(([v, t]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={mode === v}
                  onClick={() => setMode(v)}
                  className={`min-h-[40px] rounded-pill text-b2 font-bold transition-colors duration-1 ${
                    mode === v ? 'bg-accent text-on-accent shadow-accent-glow' : 'text-ink-mute hover:text-ink'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <Row label="المجموع" value={<PriceTag value={total} size="sm" tone="ink" />} />
              <Row
                label="التوصيل"
                value={mode === 'delivery' ? <PriceTag value={deliveryFee} size="sm" tone="ink" /> : 'مجاناً'}
                hint={mode === 'pickup' ? 'استلام' : null}
              />
              <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
                <span className="font-display text-h3 font-bold text-ink">الإجمالي</span>
                <PriceTag value={grandTotal} size="lg" />
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('form')}
                className="flex min-h-[52px] w-full items-center justify-between gap-2 rounded-pill bg-accent px-5 font-display text-h3 font-bold text-on-accent transition-colors duration-1 hover:bg-accent-hot"
              >
                <span>كمّل الطلب</span>
                <span className="num text-b2 font-semibold">{egp(grandTotal)} ج.م</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button onClick={submitOrder} disabled={!formValid || orderState.status === 'sending'}>
                  {orderState.status === 'sending' ? 'بيتبعت…' : 'أكّد الطلب'}
                </Button>
                <Button variant="outline" onClick={() => setStep('cart')}>ارجع</Button>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={copyOrder} className="text-cap font-semibold text-ink-mute underline decoration-dotted underline-offset-4 hover:text-ink">
                {copied ? 'اتنسخ ✓' : 'انسخ الطلب نص'}
              </button>
              <button type="button" onClick={clear} className="text-cap font-semibold text-ink-faint underline decoration-dotted underline-offset-4 hover:text-ink">
                فضّي السلة
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
