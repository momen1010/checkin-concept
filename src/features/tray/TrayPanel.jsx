import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PriceTag, { egp } from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import { db } from '@/lib/firebase.js'
import { site } from '@/config/site.js'
import { useTray } from './TrayContext.jsx'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-4 py-2.5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

/** TrayPanel — slide-over order summary + checkout (FireStore orders + WhatsApp). */
export default function TrayPanel() {
  const { open, setOpen, list, total, add, dec, remove, clear } = useTray()
  const [step, setStep] = useState('cart') // cart | form | done
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' })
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

  useEffect(() => { if (!open) { setStep('cart'); setOrderState({ status: 'idle', id: null }) } }, [open])

  const orderText = () =>
    `طلب من موقع تشك-إن${orderState.id ? ` — رقم ${orderState.id.slice(0, 6)}` : ''}\n` +
    list.map(({ item, qty }) => `• ${item.name} ×${qty} — ${egp(item.price * qty)} ج.م`).join('\n') +
    `\nالمجموع: ${egp(total)} ج.م` +
    `\nالتوصيل: ${egp(deliveryFee)} ج.م` +
    `\nالإجمالي: ${egp(grandTotal)} ج.م` +
    (form.name ? `\nالاسم: ${form.name}` : '') +
    (form.phone ? `\nالموبايل: ${form.phone}` : '') +
    (form.address ? `\nالعنوان: ${form.address}` : '') +
    (form.notes ? `\nملاحظات: ${form.notes}` : '')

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
      const ref = await addDoc(collection(db, 'orders'), {
        lines: list.map(({ item, qty }) => ({ id: item.id, name: item.name, price: item.price, qty })),
        subtotal: total,
        deliveryFee,
        total: grandTotal,
        customer: { name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), notes: form.notes.trim() },
        status: 'new',
        createdAt: serverTimestamp(),
      })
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
                  <p className="text-b1 text-ink-soft">الطلب فاضي. ضيف حاجة مقرمشة من المنيو.</p>
                  <Button variant="outline" size="sm" onClick={() => setOpen(false)}>ارجع للمنيو</Button>
                </div>
              ) : step === 'done' ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-pill bg-green-100 text-green-700">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m4 12 5 5L20 6"/></svg>
                  </span>
                  <h3 className="font-display text-h1 font-extrabold">طلبك وصل للمطعم</h3>
                  <p className="text-b1 text-ink-soft">
                    رقم الأوردر: <span className="num font-bold text-ink">{orderState.id?.slice(0, 6)}</span>
                    <br />هيتم التأكيد معاك تليفونياً على الرقم اللي كتبته.
                  </p>
                  <Button href={waLink} variant="yellow" size="md" target="_blank" rel="noreferrer">
                    ابعت الطلب واتساب كمان
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => { clear(); setOpen(false) }}>تمام</Button>
                </div>
              ) : (
                <>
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
