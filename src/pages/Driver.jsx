import { useEffect, useRef, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Badge from '@/design/components/Badge.jsx'
import Button from '@/design/components/Button.jsx'
import LiveMap from '@/components/LiveMap.jsx'
import { db } from '@/lib/firebase.js'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-4 py-2.5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

/** The driver link the owner sends on WhatsApp carries the order details in the
 *  URL fragment, so nothing private is ever stored where anyone can read it. */
function readPayload() {
  try {
    const raw = window.location.hash.replace(/^#/, '')
    if (!raw) return null
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/')
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
    const p = JSON.parse(new TextDecoder().decode(bytes))
    return p && p.c ? p : null
  } catch {
    return null
  }
}

/** Driver — phone page for whoever is delivering: one tap to start, live location,
 *  one tap when the order is handed over. No login, no app. */
export default function Driver() {
  const [payload] = useState(readPayload)
  const [code, setCode] = useState(payload?.c || '')
  const [stage, setStage] = useState(null)
  const [pos, setPos] = useState(null)
  const [watching, setWatching] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const watchId = useRef(null)
  const lastSent = useRef(0)

  const orderCode = (code || '').trim().toUpperCase()

  useEffect(() => () => { if (watchId.current != null) navigator.geolocation.clearWatch(watchId.current) }, [])

  const push = async (patch) => {
    if (!db || !orderCode) return
    const { doc, setDoc, serverTimestamp } = await import('firebase/firestore')
    await setDoc(doc(db, 'deliveries', orderCode), { ...patch, updatedAt: serverTimestamp() }, { merge: true })
  }

  const startWatch = () => {
    if (!navigator.geolocation) { setErr('المتصفح مش بيدعم تحديد الموقع.'); return }
    if (watchId.current != null) navigator.geolocation.clearWatch(watchId.current)
    watchId.current = navigator.geolocation.watchPosition(
      (p) => {
        const next = { lat: Number(p.coords.latitude.toFixed(6)), lng: Number(p.coords.longitude.toFixed(6)), at: Date.now() }
        setPos(next)
        setErr('')
        if (Date.now() - lastSent.current > 10000) {
          lastSent.current = Date.now()
          push({ ...next, stage: 'heading' }).catch(() => {})
        }
      },
      () => setErr('مش قادرين نجيب موقعك — اسمح للمتصفح بالوصول للموقع.'),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 },
    )
    setWatching(true)
  }

  const begin = async () => {
    if (!orderCode) { setErr('اكتب كود الطلب الأول.'); return }
    setBusy(true)
    try {
      await push({ stage: 'heading', at: Date.now() })
      setStage('heading')
      startWatch()
    } catch { setErr('مش قادرين نبدأ — جرّب تاني.') }
    setBusy(false)
  }

  const arrived = async () => {
    setBusy(true)
    try {
      await push({ stage: 'arrived', at: Date.now(), ...(pos || {}) })
      setStage('arrived')
      if (watchId.current != null) { navigator.geolocation.clearWatch(watchId.current); watchId.current = null }
      setWatching(false)
    } catch { setErr('مش قادرين نسجّل الوصول — جرّب تاني.') }
    setBusy(false)
  }

  const stopShare = () => {
    if (watchId.current != null) { navigator.geolocation.clearWatch(watchId.current); watchId.current = null }
    setWatching(false)
  }

  const mapsHref = payload?.a
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(payload.a)}`
    : null

  return (
    <main className="bg-cream py-section">
      <div className="shell max-w-xl">
        <SectionHeading
          eyebrow="للسواق"
          title="توصيل طلب"
          lead="افتح اللينك اللي وصلك، اضغط ابدأ التوصيل، وسيب الصفحة مفتوحة عشان العميل يشوف مكانك."
        />

        {!payload && (
          <div className="mt-8 rounded-lg border border-line bg-paper p-5">
            <label htmlFor="drv-code" className="mb-1 block text-b2 font-semibold">كود الطلب</label>
            <input id="drv-code" className={inputCls} value={code} onChange={(e) => setCode(e.target.value)} placeholder="K7P2QX" dir="ltr" autoComplete="off" />
            <p className="mt-2 text-cap text-ink-mute">لو معاك اللينك الكامل من المطعم، العنوان والتفاصيل هتظهر لوحدها.</p>
          </div>
        )}

        {payload && (
          <div className="mt-8 rounded-lg border border-line bg-paper p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="num font-display text-h2 font-extrabold" dir="ltr">#{payload.c}</span>
              <Badge tone={stage === 'arrived' ? 'green' : stage === 'heading' ? 'red' : 'yellow'}>
                {stage === 'arrived' ? 'اتسلّم' : stage === 'heading' ? 'في الطريق' : 'لسه مبدأش'}
              </Badge>
            </div>
            <dl className="mt-4 space-y-2 text-b1">
              <div className="flex justify-between gap-3"><dt className="text-ink-mute">العميل</dt><dd className="font-semibold">{payload.n || '—'}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink-mute">الموبايل</dt>
                <dd>{payload.p ? <a className="num font-semibold text-red-600 underline" dir="ltr" href={`tel:${payload.p}`}>{payload.p}</a> : '—'}</dd>
              </div>
              <div className="flex justify-between gap-3"><dt className="text-ink-mute">الفرع</dt><dd className="font-semibold">{payload.b || '—'}</dd></div>
              <div className="flex flex-col gap-1"><dt className="text-ink-mute">العنوان</dt><dd className="font-semibold leading-relaxed">{payload.a || '—'}</dd></div>
              {payload.t ? <div className="flex justify-between gap-3"><dt className="text-ink-mute">الإجمالي</dt><dd className="num font-bold">{payload.t} ج.م (كاش)</dd></div> : null}
            </dl>
            {mapsHref && (
              <a href={mapsHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-b2 font-bold text-red-600">
                افتح العنوان على خرائط جوجل
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 13v6H6V6h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>
              </a>
            )}
          </div>
        )}

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Button variant="primary" onClick={begin} disabled={busy || !orderCode}>
            {stage === 'heading' ? 'إعادة تشغيل المشاركة' : 'ابدأ التوصيل'}
          </Button>
          <Button variant="yellow" onClick={arrived} disabled={busy || !orderCode || stage === 'arrived'}>
            وصلت للعميل
          </Button>
        </div>
        {watching && (
          <button onClick={stopShare} className="mt-2 text-cap font-semibold text-ink-mute underline">وقّف مشاركة الموقع</button>
        )}
        {err && <p className="mt-3 text-b2 font-semibold text-red-600" role="alert">{err}</p>}

        {pos && (
          <div className="mt-5">
            <LiveMap center={pos} zoom={16} markers={[{ lat: pos.lat, lng: pos.lng, tone: '#B61115', label: 'مكانك' }]} height={200} />
            <p className="mt-2 text-cap text-ink-mute">
              {watching ? 'موقعك بيتبعت للعميل كل ١٠ ثواني.' : 'مشاركة الموقع متوقفة.'}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
