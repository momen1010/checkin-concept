import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PriceTag, { egp } from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import { db } from '@/lib/firebase.js'
import { site } from '@/config/site.js'
import { branches } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'
import { pickUpsells } from '@/lib/upsell.js'
import ItemImage from '@/design/components/ItemImage.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import { newOrderCode, phoneHash } from '@/lib/codes.js'
import AlsoOrdered from '@/components/AlsoOrdered.jsx'
import { useTray } from './TrayContext.jsx'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-4 py-2.5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

/** TrayPanel — slide-over order summary + checkout (FireStore orders + WhatsApp). */
export default function TrayPanel() {
  const { open, setOpen, list, total, add, addMany, dec, remove, clear } = useTray()
  const [step, setStep] = useState('cart') // cart | form | done
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '', branch: branches[0]?.name || '' })
  const [trackCode, setTrackCode] = useState(null)
  const [lastOrder, setLastOrder] = useState(null)
  const [orderState, setOrderState] = useState({ status: 'idle', id: null })
  const [copied, setCopied] = useState(false)
  const closeBtn = useRef(null)
  const deliveryFee = site.deliveryFee || 0
  const grandTotal = total + (list.length ? deliveryFee : 0)

  useEffect(() => {
    if (!open) return undefined
    closeBtn.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, setOpen])

  useEffect(() => { if (!open) { setStep('cart'); setOrderState({ status: 'idle', id: null }); setTrackCode(null) } }, [open])

  // the last order this browser sent, kept on the device only, for a one-tap reorder
  useEffect(() => {
    if (!open) return
    try {
      const raw = localStorage.getItem('checkin-last-order')
      const parsed = raw ? JSON.parse(raw) : null
      setLastOrder(Array.isArray(parsed?.lines) && parsed.lines.length ? parsed.lines : null)
    } catch { setLastOrder(null) }
  }, [open])

  const { items: menu } = useMenu()

  const reorder = () => {
    if (!lastOrder?.length) return
    const byId = new Map(menu.map((i) => [i.id, i]))
    const entries = lastOrder
      .map((l) => ({ item: byId.get(l.id) || l, qty: Math.max(1, Number(l.qty) || 1) }))
      .filter((e) => e.item && e.item.name && e.item.price != null)
    if (entries.length) addMany(entries)
  }
  const upsells = pickUpsells(list, menu)

  // tracking link for the WhatsApp message: the order code only, never the
  // phone, name or address (they stay in the message body, not in the URL)
  const trackLink = trackCode
    ? `${typeof window !== 'undefined' ? window.location.origin : 'https://elshre3y.vercel.app'}/track?code=${trackCode}`
    : ''

  const orderText = () =>
    `طلب من موقع مطعم الشريعي${orderState.id ? ` — رقم ${orderState.id.slice(0, 6)}` : ''}\n` +
    list.map(({ item, qty }) => `• ${item.offerId && !item.name.includes('عرض') ? 'عرض ' : ''}${item.name} ×${qty} — ${egp(item.price * qty)} ج.م`).join('\n') +
    `\nالمجموع: ${egp(total)} ج.م` +
    `\nالتوصيل: ${egp(deliveryFee)} ج.م` +
    `\nالإجمالي: ${egp(grandTotal)} ج.م` +
    (form.branch ? `\nالفرع: ${form.branch}` : '') +
    (trackCode ? `\nرقم المتابعة: ${trackCode}` : '') +
    (form.name ? `\nالاسم: ${form.name}` : '') +
    (form.phone ? `\nالموبايل: ${form.phone}` : '') +
    (form.address ? `\nالعنوان: ${form.address}` : '') +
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
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')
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
        customer: { name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), notes: form.notes.trim(), branch: form.branch },
        trackCode: code,
        status: 'new',
        createdAt: serverTimestamp(),
      })
      const { doc, setDoc } = await import('firebase/firestore')
      // only a hash of the phone is stored: the lookup itself runs on the server
      await setDoc(doc(db, 'track', code), {
        status: 'new',
        phoneHash: hashed,
        orderId: ref.id,
        updatedAt: serverTimestamp(),
      })
      try {
        localStorage.setItem('checkin-last-order', JSON.stringify({
          savedAt: Date.now(),
          lines: list.map(({ item, qty }) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            qty,
            img: item.img,
            ...(item.offerId ? { offerId: item.offerId, oldPrice: item.oldPrice, includes: item.includes } : {}),
          })),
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
  const formValid = form.name.trim().length >= 2 && /^[0-9+\s-]{8,}$/.test(form.phone.trim()) && form.address.trim().length >= 5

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
              <h2 className="font-display text-h1 font-extrabold">
                {step === 'done' ? 'تم الطلب' : step === 'form' ? 'بيانات التوصيل' : 'طلبك'}
              </h2>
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
              {list.length === 0 && step === 'cart' ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span aria-hidden>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-ink-mute"><path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M7 12a5 5 0 0 1 10 0"/><path d="M12 7V5"/><path d="M10 4h4"/></svg>
                  </span>
                  <p className="text-b1 text-ink-soft">الطلب فاضي. اختار من المنيو اللي على مزاجك.</p>
                  <Button variant="outline" size="sm" onClick={() => setOpen(false)}>ارجع للمنيو</Button>
                </div>
              ) : step === 'done' ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-pill bg-green-100 text-green-700">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m4 12 5 5L20 6"/></svg>
                  </span>
                  <h3 className="font-display text-h1 font-extrabold">طلبك وصل للمطعم</h3>
                  <p className="text-b1 text-ink-soft">
                    رقم المتابعة: <span className="num font-bold text-ink" dir="ltr">{trackCode}</span>
                    <br />تابع حالة طلبك من صفحة <a href={`/track?code=${trackCode}`} className="font-semibold text-red-600 underline">تتبع الطلب</a> برقم المتابعة ورقم موبايلك.
                  </p>
                  <Button href={waLink} variant="yellow" size="md" target="_blank" rel="noreferrer">
                    ابعت الطلب واتساب كمان
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => { clear(); setOpen(false) }}>تمام</Button>
                </div>
              ) : (
                <>
                  {step === 'cart' && lastOrder?.length > 0 && (
                    <button
                      type="button"
                      onClick={reorder}
                      className="mb-4 flex w-full items-center justify-between gap-3 rounded-lg border-2 border-dashed border-line bg-paper px-4 py-3 text-start transition-colors duration-2 hover:border-red-600"
                    >
                      <span>
                        <span className="block font-display text-b1 font-bold">اطلب نفس الطلب تاني</span>
                        <span className="block text-cap text-ink-mute">{lastOrder.length} صنف من آخر طلب ليك</span>
                      </span>
                      <span className="shrink-0 rounded-pill bg-red-600 px-3 py-1.5 text-cap font-bold text-white">زوّده</span>
                    </button>
                  )}
                  <ul className="space-y-3">
                    {list.map(({ item, qty }) => (
                      <li key={item.id} className="flex items-center gap-3 rounded-lg border border-line bg-paper p-3">
                        <ItemImage src={photoFor(item)} name={item.name} className="h-14 w-14 shrink-0 rounded-md" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            {item.offerId && <span className="rounded-pill bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">عرض</span>}
                            <span className="truncate font-display text-b1 font-bold">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {item.oldPrice ? <span className="num text-cap text-ink-mute line-through">{egp(item.oldPrice)} ج.م</span> : null}
                            <PriceTag value={item.price} size="sm" className={item.offerId ? 'text-red-600' : 'text-ink-mute'} />
                          </div>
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

                  {step === 'cart' && <AlsoOrdered list={list} menu={menu} onAdd={add} />}

                  {step === 'cart' && upsells.length > 0 && (
                    <div className="mt-5 rounded-lg border border-dashed border-line bg-paper/60 p-3">
                      <p className="mb-2 text-cap font-bold text-ink-mute">تنساش تضيف؟</p>
                      <div className="flex flex-wrap gap-2">
                        {upsells.map((u) => (
                          <button
                            key={u.id}
                            onClick={() => add(u)}
                            className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-paper px-3 py-1.5 text-cap font-bold text-ink-soft transition-colors duration-2 hover:border-red-600 hover:text-red-600"
                          >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
                            {u.name}
                            <span className="num">{egp(u.price)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 'form' && (
                    <div className="mt-5 space-y-3 border-t border-line pt-5">
                      <div>
                        <label htmlFor="ord-name" className="mb-1 block text-b2 font-semibold">الاسم</label>
                        <input id="ord-name" className={inputCls} value={form.name} onChange={set('name')} placeholder="اسمك" autoComplete="name" />
                      </div>
                      <div>
                        <label htmlFor="ord-phone" className="mb-1 block text-b2 font-semibold">رقم الموبايل</label>
                        <input id="ord-phone" className={inputCls} value={form.phone} onChange={set('phone')} placeholder="01xxxxxxxxx" inputMode="tel" autoComplete="tel" dir="ltr" />
                      </div>
                      <div>
                        <label htmlFor="ord-address" className="mb-1 block text-b2 font-semibold">العنوان بالتفصيل</label>
                        <input id="ord-address" className={inputCls} value={form.address} onChange={set('address')} placeholder="الشارع، رقم العمارة، الدور، علامة مميزة" autoComplete="street-address" />
                      </div>
                      <div>
                        <span className="mb-1 block text-b2 font-semibold">أقرب فرع ليك</span>
                        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="الفرع">
                          {branches.map((b) => (
                            <button
                              key={b.name}
                              type="button"
                              role="radio"
                              aria-checked={form.branch === b.name}
                              onClick={() => setForm((f) => ({ ...f, branch: b.name }))}
                              className={`rounded-md border px-3 py-2 text-b2 font-bold transition-colors duration-2 ${form.branch === b.name ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-soft hover:border-ink'}`}
                            >
                              {b.name.replace('فرع ', '')}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="ord-notes" className="mb-1 block text-b2 font-semibold">ملاحظات (اختياري)</label>
                        <input id="ord-notes" className={inputCls} value={form.notes} onChange={set('notes')} placeholder="من غير مخلل، صوص زيادة…" />
                      </div>
                      {orderState.status === 'error' && (
                        <p className="text-center text-cap font-semibold text-red-600" role="alert">الطلب ما وصلش — جرّب تاني.</p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {list.length > 0 && step !== 'done' && (
              <div className="border-t border-line px-5 py-4">
                <div className="mb-3 space-y-1">
                  <div className="flex items-center justify-between text-b2 text-ink-soft">
                    <span>المجموع</span>
                    <PriceTag value={total} size="sm" />
                  </div>
                  <div className="flex items-center justify-between text-b2 text-ink-soft">
                    <span>التوصيل</span>
                    <PriceTag value={deliveryFee} size="sm" />
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-2">
                    <span className="text-b1 font-bold">الإجمالي</span>
                    <PriceTag value={grandTotal} size="lg" />
                  </div>
                </div>
                {step === 'cart' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="yellow" onClick={() => setStep('form')}>كمّل الطلب</Button>
                    <Button variant="ghost" size="md" onClick={clear} className="border border-line">فضّي الطلب</Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="yellow" onClick={submitOrder} disabled={!formValid || orderState.status === 'sending'}>
                      {orderState.status === 'sending' ? 'بيتبعت…' : 'أكّد الطلب'}
                    </Button>
                    <Button variant="ghost" size="md" onClick={() => setStep('cart')} className="border border-line">ارجع</Button>
                  </div>
                )}
                <button type="button" onClick={copyOrder} className="mt-2 w-full text-center text-cap font-semibold text-ink-mute underline decoration-dotted underline-offset-4 hover:text-ink">
                  {copied ? 'اتنسخ ✓' : 'انسخ الطلب نص'}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
