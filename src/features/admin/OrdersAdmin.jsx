import { useEffect, useMemo, useRef, useState } from 'react'
import Button from '@/design/components/Button.jsx'
import Badge from '@/design/components/Badge.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import { db, auth } from '@/lib/firebase.js'
import { randomToken, sha256Hex } from '@/lib/codes.js'
import { orderStatuses, site } from '@/config/site.js'
import { computeInsights, saveInsights } from '@/lib/insights.js'

const inputCls =
  'rounded-md border border-line bg-paper px-3 py-2 font-body text-b2 text-ink focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

const REFRESH_MS = 20000

const money = (n) => new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(n || 0)
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
const toDate = (v) => (v?.toDate ? v.toDate() : v ? new Date(v) : null)

function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  } catch { /* browser blocked audio */ }
}

/** A4 kitchen ticket for one order — printed from the browser, no backend. */
function printTicket(o) {
  const when = toDate(o.createdAt)
  const lines = (o.lines || []).map((l) => `<tr><td>${l.name}</td><td>${l.qty}</td><td>${l.price * l.qty}</td></tr>`).join('')
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>طلب ${o.id.slice(0, 6)}</title>
<style>
  body{font-family:system-ui,Arial,sans-serif;padding:16px;color:#111;width:72mm}
  h1{font-size:18px;margin:0 0 2px} .muted{color:#555;font-size:12px}
  table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}
  td{padding:4px 0;border-bottom:1px dashed #bbb} td:first-child{width:60%} td:nth-child(2),td:last-child{text-align:center}
  .tot{margin-top:10px;font-size:14px} .tot div{display:flex;justify-content:space-between;padding:2px 0}
  .big{font-weight:800;font-size:16px;border-top:1px solid #111;margin-top:4px;padding-top:4px}
  .cust{margin-top:10px;font-size:13px;line-height:1.6}
</style></head><body>
<h1>${site.name} — elshre3y</h1>
<div class="muted">طلب #${o.id.slice(0, 6).toUpperCase()} · ${when ? when.toLocaleString('ar-EG') : ''}</div>
<table>${lines}</table>
<div class="tot">
  <div><span>المجموع</span><span>${money(o.subtotal)} ج.م</span></div>
  <div><span>التوصيل</span><span>${money(o.deliveryFee)} ج.م</span></div>
  <div class="big"><span>الإجمالي</span><span>${money(o.total)} ج.م</span></div>
</div>
<div class="cust">
  <div><b>${o.customer?.name || ''}</b></div>
  <div>${o.customer?.phone || ''}</div>
  <div>${o.customer?.address || ''}</div>
  <div>${o.customer?.branch || ''}</div>
  ${o.customer?.notes ? `<div>ملاحظات: ${o.customer.notes}</div>` : ''}
  ${o.trackCode ? `<div>كود المتابعة: ${o.trackCode}</div>` : ''}
</div>
</body></html>`
  const w = window.open('', '_blank', 'width=380,height=640')
  if (!w) return
  w.document.write(html)
  w.document.close()
  w.focus()
  setTimeout(() => w.print(), 300)
}

/** Driver link: a random short-lived token. The customer's details stay in the
 *  order; the driver gets them only after the server trades the token for a
 *  session that can see that one order. */
async function makeDriverLink(o) {
  const { doc, setDoc, updateDoc, serverTimestamp } = await import('firebase/firestore')
  const token = randomToken(32)
  const hash = await sha256Hex(token)
  const expiresAt = Date.now() + 4 * 3600000
  await setDoc(doc(db, 'dispatch', hash), { orderId: o.id, createdAt: serverTimestamp(), expiresAt, revoked: false })
  await updateDoc(doc(db, 'orders', o.id), { driverLinkHash: hash, driverLinkExpiresAt: expiresAt })
  return `${site.url}/d/${token}`
}

/** OrdersAdmin — live order board: today's numbers, new-order alert, ticket print. */
export default function OrdersAdmin() {
  const [docs, setDocs] = useState(null)
  const [tick, setTick] = useState(0)
  const [branch, setBranch] = useState('all')
  const [fresh, setFresh] = useState([])
  const [copied, setCopied] = useState(null)
  const [insightNote, setInsightNote] = useState('')
  const insightSaved = useRef(false)
  const seen = useRef(null)

  useEffect(() => {
    if (!db) { setDocs([]); return undefined }
    let alive = true
    const load = () => {
      import('firebase/firestore')
        .then(({ collection, getDocs, orderBy, query }) =>
          getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'))))
        .then((snap) => {
          if (!alive) return
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
          setDocs(list)
          const ids = new Set(list.map((o) => o.id))
          if (seen.current) {
            const added = list.filter((o) => !seen.current.has(o.id))
            if (added.length) {
              setFresh(added.map((o) => o.id))
              beep()
            }
          }
          seen.current = ids
          if (!insightSaved.current && list.length) {
            insightSaved.current = true
            saveInsights(computeInsights(list)).catch(() => {})
          }
        })
        .catch(() => { if (alive) setDocs((d) => d || []) })
    }
    load()
    const t = setInterval(load, REFRESH_MS)
    return () => { alive = false; clearInterval(t) }
  }, [tick])

  const reload = () => setTick((t) => t + 1)

  const stats = useMemo(() => {
    const list = docs || []
    const today = dayKey(new Date())
    const todays = list.filter((o) => {
      const d = toDate(o.createdAt)
      return d && dayKey(d) === today
    })
    const live = todays.filter((o) => o.status !== 'cancelled')
    const revenue = live.reduce((s, o) => s + (Number(o.total) || 0), 0)
    const items = {}
    for (const o of live) for (const l of o.lines || []) items[l.name] = (items[l.name] || 0) + (l.qty || 0)
    const top = Object.entries(items).sort((a, b) => b[1] - a[1]).slice(0, 3)
    return {
      count: todays.length,
      revenue,
      avg: live.length ? Math.round(revenue / live.length) : 0,
      top,
      open: list.filter((o) => o.status === 'new' || o.status === 'preparing').length,
    }
  }, [docs])

  const visible = useMemo(() => {
    const list = docs || []
    if (branch === 'all') return list
    return list.filter((o) => (o.customer?.branch || '').includes(branch))
  }, [docs, branch])

  const [confirmId, setConfirmId] = useState(null)
  const [wipeOpen, setWipeOpen] = useState(false)
  const [wipeText, setWipeText] = useState('')
  const [note, setNote] = useState('')
  const rowButtons = useRef(new Map())
  const boardRef = useRef(null)

  const orderLabel = (o) => `#${o.id.slice(0, 6)}${o.customer?.name ? ` — ${o.customer.name}` : ''} — ${money(o.total)} ج.م`

  const focusAfterDelete = (remaining, index) => {
    requestAnimationFrame(() => {
      const next = remaining[Math.min(index, remaining.length - 1)]
      const btn = next ? rowButtons.current.get(next.id) : null
      if (btn) btn.focus()
      else boardRef.current?.focus()
    })
  }

  const deleteOrder = async (o) => {
    const { doc, deleteDoc, getDoc } = await import('firebase/firestore')
    const list = visible
    const index = list.findIndex((x) => x.id === o.id)
    const remaining = list.filter((x) => x.id !== o.id)
    try {
      if (o.driverLinkHash) await deleteDoc(doc(db, 'dispatch', o.driverLinkHash)).catch(() => {})
      await deleteDoc(doc(db, 'orders', o.id))
      const after = await getDoc(doc(db, 'orders', o.id))
      if (after.exists()) throw new Error('still-there')
      setDocs((cur) => (cur || []).filter((x) => x.id !== o.id))
      setConfirmId(null)
      setNote(`اتحذف الطلب ${orderLabel(o)}.`)
      focusAfterDelete(remaining, index)
    } catch {
      setConfirmId(null)
      setNote('الحذف فشل والطلب لسه موجود. جرّب تاني.')
      reload()
    }
  }

  const wipeAll = async () => {
    const { doc, deleteDoc } = await import('firebase/firestore')
    const list = docs || []
    let done = 0
    try {
      for (const o of list) {
        if (o.driverLinkHash) await deleteDoc(doc(db, 'dispatch', o.driverLinkHash)).catch(() => {})
        await deleteDoc(doc(db, 'orders', o.id))
        done += 1
      }
      setDocs([])
      setWipeOpen(false)
      setWipeText('')
      setNote(`اتمسح ${done} طلب.`)
      requestAnimationFrame(() => boardRef.current?.focus())
    } catch {
      setWipeOpen(false)
      setWipeText('')
      setNote(`اتمسح ${done} طلب وحصلت مشكلة في الباقي. جرّب تاني.`)
      reload()
    }
  }

  const setStatus = async (id, status) => {
    const { doc, updateDoc, setDoc, serverTimestamp } = await import('firebase/firestore')
    await updateDoc(doc(db, 'orders', id), { status })
    const order = docs?.find((d) => d.id === id)
    if (order?.trackCode) {
      await setDoc(doc(db, 'track', order.trackCode), { status, updatedAt: serverTimestamp() }, { merge: true })
      // push to every device watching this order (works with the app closed)
      try {
        const idToken = await auth?.currentUser?.getIdToken()
        if (idToken) {
          await fetch('/api/notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` },
            body: JSON.stringify({ code: order.trackCode, status }),
          })
        }
      } catch { /* notification is best effort */ }
    }
    reload()
  }

  const copyDriver = async (o) => {
    try {
      const url = await makeDriverLink(o)
      await navigator.clipboard.writeText(url)
      setCopied(o.id)
      setTimeout(() => setCopied(null), 1800)
      reload()
    } catch {
      setInsightNote('مش قادرين نعمل لينك السواق')
      setTimeout(() => setInsightNote(''), 3000)
    }
  }

  const revokeDriver = async (o) => {
    if (!o.driverLinkHash) return
    try {
      const { doc, setDoc } = await import('firebase/firestore')
      await setDoc(doc(db, 'dispatch', o.driverLinkHash), { revoked: true }, { merge: true })
      setInsightNote('اتلغى لينك السواق')
      setTimeout(() => setInsightNote(''), 3000)
      reload()
    } catch { /* ignore */ }
  }

  const refreshInsights = async () => {
    try {
      const data = computeInsights(docs || [])
      await saveInsights(data)
      setInsightNote(`اتحدّثت من ${data.orders} طلب — ${Object.keys(data.pairs).length} صنف ليه اقتراحات`)
      setTimeout(() => setInsightNote(''), 4000)
    } catch {
      setInsightNote('مش قادرين نحدّث الاقتراحات')
    }
  }

  if (!docs) return <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>

  return (
    <div>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['طلبات النهاردة', money(stats.count), 'طلب'],
          ['إيراد النهاردة', money(stats.revenue), 'ج.م'],
          ['متوسط الطلب', money(stats.avg), 'ج.م'],
          ['محتاج متابعة', money(stats.open), 'طلب'],
        ].map(([label, value, unit]) => (
          <div key={label} className="rounded-lg border border-line bg-surface p-4">
            <p className="text-cap font-semibold text-ink-mute">{label}</p>
            <p className="mt-1 font-display text-h1 font-extrabold">
              <span className="num">{value}</span> <span className="text-b2 font-bold text-ink-mute">{unit}</span>
            </p>
          </div>
        ))}
      </div>

      {stats.top.length > 0 && (
        <div className="mt-3 rounded-lg border border-line bg-paper p-4">
          <p className="text-cap font-semibold text-ink-mute">الأكثر مبيعاً النهاردة</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {stats.top.map(([name, qty]) => (
              <span key={name} className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1 text-b2 font-bold">
                {name}
                <span className="num text-ink-mute">×{qty}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-b2 font-semibold">
          الفرع
          <select className={inputCls} value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="all">كل الفروع</option>
            <option value="مركز الفشن">مركز الفشن</option>
          </select>
        </label>
        <Button size="sm" variant="outline" onClick={reload}>حدّث</Button>
        <Button size="sm" variant="outline" onClick={refreshInsights}>اقتراحات المنيو</Button>
        <Button size="sm" variant="outline" onClick={() => { setWipeOpen(true); setWipeText('') }}>امسح كل الطلبات</Button>
        {insightNote && <span className="text-cap font-semibold text-green-700">{insightNote}</span>}
        <span className="text-cap text-ink-mute">بيتحدّث لوحده كل ٢٠ ثانية</span>
      </div>

      {wipeOpen && (
        <div
          role="alertdialog"
          aria-label="تأكيد مسح كل الطلبات"
          className="mt-3 rounded-lg border-2 border-red-600 bg-paper p-4"
          onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setWipeOpen(false); setWipeText('') } }}
        >
          <p className="text-b2 font-semibold">ده هيمسح كل الطلبات ({(docs || []).length}) نهائي، ومش هينفع ترجّعها.</p>
          <label className="mt-2 block text-b2 font-semibold">
            اكتب كلمة «امسح» تحت لو متأكد
            <input
              className={`${inputCls} mt-1 block w-40`}
              value={wipeText}
              onChange={(e) => setWipeText(e.target.value)}
              aria-label="اكتب كلمة امسح للتأكيد"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="primary" disabled={wipeText.trim() !== 'امسح'} onClick={wipeAll}>امسح كل الطلبات نهائي</Button>
            <Button size="sm" variant="outline" autoFocus onClick={() => { setWipeOpen(false); setWipeText('') }}>إلغاء</Button>
          </div>
        </div>
      )}

      <p role="status" aria-live="polite" className="mt-3 text-b2 font-semibold text-ink-soft">{note}</p>

      {visible.length === 0 && <p className="mt-8 text-b1 text-ink-mute">مفيش طلبات لسه.</p>}

      <div ref={boardRef} tabIndex={-1} className="mt-6 space-y-3 focus:outline-none">
        {visible.map((o) => {
          const isFresh = fresh.includes(o.id)
          return (
            <div key={o.id} className={`rounded-lg border p-5 transition-colors ${isFresh ? 'border-accent bg-accent/10' : 'border-line bg-surface'}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="num font-display text-h3 font-extrabold">#{o.id.slice(0, 6)}</span>
                  {isFresh && <Badge tone="red">جديد</Badge>}
                  {o.trackCode && <span className="num rounded-pill border border-line px-2 py-0.5 text-cap text-ink-mute" dir="ltr">{o.trackCode}</span>}
                  <span className="text-b2 text-ink-mute">
                    {toDate(o.createdAt)?.toLocaleString('ar-EG') || ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    className={inputCls}
                    value={o.status || 'new'}
                    onChange={(e) => setStatus(o.id, e.target.value)}
                    aria-label="حالة الطلب"
                  >
                    {orderStatuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  <Button size="sm" variant="yellow" onClick={() => copyDriver(o)}>
                    {copied === o.id ? 'اتنسخ ✓' : 'لينك السواق'}
                  </Button>
                  {o.driverLinkHash && (
                    <Button size="sm" variant="ghost" onClick={() => revokeDriver(o)}>ألغي اللينك</Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => printTicket(o)}>طباعة</Button>
                  <span
                    className="contents"
                    ref={(el) => { if (el) rowButtons.current.set(o.id, el.querySelector('button')); else rowButtons.current.delete(o.id) }}
                  >
                    <Button size="sm" variant="ghost" onClick={() => setConfirmId(o.id)} aria-label={`احذف الطلب ${orderLabel(o)}`}>احذف الطلب</Button>
                  </span>
                </div>
              </div>

              {confirmId === o.id && (
                <div
                  role="alertdialog"
                  aria-label={`تأكيد حذف الطلب ${orderLabel(o)}`}
                  className="mt-3 rounded-md border-2 border-red-600 bg-paper p-3"
                  onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setConfirmId(null) } }}
                >
                  <p className="text-b2 font-semibold">تحذف الطلب {orderLabel(o)}؟ الحذف نهائي.</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button size="sm" variant="primary" onClick={() => deleteOrder(o)}>أيوه، احذف الطلب</Button>
                    <Button size="sm" variant="outline" autoFocus onClick={() => setConfirmId(null)}>إلغاء</Button>
                  </div>
                </div>
              )}

              <ul className="mt-3 space-y-1 text-b2 text-ink-soft">
                {(o.lines || []).map((l, i) => (
                  <li key={i}>
                    • {l.name} ×{l.qty} — <span className="num">{l.price * l.qty}</span> ج.م
                    {l.offerId && <span className="ms-2 rounded-pill bg-accent px-1.5 py-0.5 text-[10px] font-bold text-on-accent">عرض</span>}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-b2">
                <span>الإجمالي: <PriceTag value={o.total} size="sm" /></span>
                {o.customer && (
                  <span className="text-ink-soft">
                    {o.customer.name} — <span dir="ltr">{o.customer.phone}</span>
                    {o.customer.address ? ` — ${o.customer.address}` : ''}
                    {o.customer.branch ? ` — ${o.customer.branch}` : ''}
                    {o.customer.notes ? ` — ${o.customer.notes}` : ''}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
