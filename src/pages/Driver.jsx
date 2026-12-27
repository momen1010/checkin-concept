import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Badge from '@/design/components/Badge.jsx'
import Button from '@/design/components/Button.jsx'
import LiveMap from '@/components/LiveMap.jsx'
import { firebaseConfig, isFirebaseConfigured } from '@/lib/firebase.js'

const SHARE_MS = 10000

const fmtLeft = (ms) => {
  if (ms <= 0) return 'خلص'
  const total = Math.floor(ms / 60000)
  const h = Math.floor(total / 60)
  const m = total % 60
  if (h && m) return `${h} ساعة و${m} دقيقة`
  if (h) return `${h} ساعة`
  return `${m} دقيقة`
}

/** Driver — the link the owner sends is a short-lived token (/d/<token>), not a
 *  data blob. The server trades it for a session that can see only this order. */
export default function Driver() {
  const { token } = useParams()
  const [phase, setPhase] = useState('opening') // opening | ready | invalid | expired
  const [order, setOrder] = useState(null)
  const [expiresAt, setExpiresAt] = useState(null)
  const [stage, setStage] = useState(null)
  const [pos, setPos] = useState(null)
  const [watching, setWatching] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const watchId = useRef(null)
  const lastSent = useRef(0)
  const drvDb = useRef(null)

  useEffect(() => {
    let alive = true
    const open = async () => {
      try {
        const res = await fetch('/api/driver-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })
        const data = await res.json().catch(() => ({}))
        if (!alive) return
        if (!res.ok) {
          setPhase(res.status === 410 ? 'expired' : 'invalid')
          return
        }
        if (isFirebaseConfigured) {
          // own Firebase app instance: a driver link must not replace the
          // owner's admin session (or anything else) in this browser
          const { initializeApp, getApps, getApp } = await import('firebase/app')
          const { getAuth, signInWithCustomToken } = await import('firebase/auth')
          const { getFirestore, doc, getDoc } = await import('firebase/firestore')
          const name = 'checkin-driver'
          const dapp = getApps().some((a) => a.name === name) ? getApp(name) : initializeApp(firebaseConfig, name)
          await signInWithCustomToken(getAuth(dapp), data.token)
          drvDb.current = getFirestore(dapp)
          const snap = await getDoc(doc(drvDb.current, 'orders', data.orderId))
          if (!alive) return
          setOrder(snap.exists() ? { id: snap.id, ...snap.data() } : null)
        }
        setExpiresAt(Number(data.expiresAt) || null)
        setPhase('ready')
      } catch {
        if (alive) setPhase('invalid')
      }
    }
    open()
    return () => { alive = false }
  }, [token])

  useEffect(() => () => { if (watchId.current != null) navigator.geolocation.clearWatch(watchId.current) }, [])

  // stop sharing by itself when the link expires
  useEffect(() => {
    if (!expiresAt) return undefined
    const left = expiresAt - Date.now()
    if (left <= 0) return undefined
    const t = setTimeout(() => {
      if (watchId.current != null) { navigator.geolocation.clearWatch(watchId.current); watchId.current = null }
      setWatching(false)
      setPhase('expired')
    }, left)
    return () => clearTimeout(t)
  }, [expiresAt])

  const push = async (patch) => {
    if (!drvDb.current || !order) return
    const { doc, setDoc, serverTimestamp } = await import('firebase/firestore')
    await setDoc(doc(drvDb.current, 'deliveries', order.id), { ...patch, updatedAt: serverTimestamp() }, { merge: true })
  }

  const startWatch = () => {
    if (!navigator.geolocation) { setErr('المتصفح مش بيدعم تحديد الموقع.'); return }
    if (watchId.current != null) navigator.geolocation.clearWatch(watchId.current)
    watchId.current = navigator.geolocation.watchPosition(
      (p) => {
        const next = { lat: Number(p.coords.latitude.toFixed(6)), lng: Number(p.coords.longitude.toFixed(6)), at: Date.now() }
        setPos(next)
        setErr('')
        if (Date.now() - lastSent.current > SHARE_MS) {
          lastSent.current = Date.now()
          push({ ...next, stage: 'heading', expireAt: Date.now() + 6 * 3600000 }).catch(() => {})
        }
      },
      () => setErr('مش قادرين نجيب موقعك — اسمح للمتصفح بالوصول للموقع.'),
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 },
    )
    setWatching(true)
  }

  const begin = async () => {
    setBusy(true)
    try {
      await push({ stage: 'heading', at: Date.now(), expireAt: Date.now() + 6 * 3600000 })
      setStage('heading')
      startWatch()
    } catch { setErr('مش قادرين نبدأ — اللينك ممكن يكون خلص.') }
    setBusy(false)
  }

  const arrived = async () => {
    setBusy(true)
    try {
      await push({ stage: 'arrived', at: Date.now(), ...(pos || {}), expireAt: Date.now() + 30 * 60000 })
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

  const mapsHref = order?.customer?.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.customer.address)}`
    : null

  if (phase === 'opening') {
    return (
      <main className="bg-canvas py-section">
        <div className="shell max-w-xl text-center">
          <p className="text-b1 text-ink-mute">بنجهّز الطلب…</p>
        </div>
      </main>
    )
  }

  if (phase === 'invalid' || phase === 'expired') {
    return (
      <main className="bg-canvas py-section">
        <div className="shell max-w-xl">
          <SectionHeading eyebrow="للسواق" title={phase === 'expired' ? 'اللينك خلص' : 'اللينك مش صالح'} />
          <p className="mt-4 rounded-lg border border-line bg-paper p-5 text-b1 text-ink-soft">
            {phase === 'expired'
              ? 'اللينك ده كان مخصص لطلب واحد ومدته خلصت. كلّم المطعم يبعتلك لينك جديد.'
              : 'اللينك ده مش شغال أو اتلغى. كلّم المطعم يبعتلك لينك جديد.'}
          </p>
        </div>
      </main>
    )
  }

  const c = order?.customer || {}
  const left = expiresAt ? expiresAt - Date.now() : null

  return (
    <main className="bg-canvas py-section">
      <div className="shell max-w-xl">
        <SectionHeading
          eyebrow="للسواق"
          title="توصيل طلب"
          lead="اضغط ابدأ التوصيل وسيب الصفحة مفتوحة، العميل هيشوف مكانك على الخريطة."
        />

        <div className="mt-8 rounded-lg border border-line bg-paper p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="num font-display text-h2 font-extrabold" dir="ltr">#{order?.trackCode || order?.id?.slice(0, 8)}</span>
            <Badge tone={stage === 'arrived' ? 'green' : stage === 'heading' ? 'red' : 'yellow'}>
              {stage === 'arrived' ? 'اتسلّم' : stage === 'heading' ? 'في الطريق' : 'لسه مبدأش'}
            </Badge>
          </div>
          <dl className="mt-4 space-y-2 text-b1">
            <div className="flex justify-between gap-3"><dt className="text-ink-mute">العميل</dt><dd className="font-semibold">{c.name || '—'}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-mute">الموبايل</dt>
              <dd>{c.phone ? <a className="num font-semibold text-red-600 underline" dir="ltr" href={`tel:${c.phone}`}>{c.phone}</a> : '—'}</dd>
            </div>
            <div className="flex justify-between gap-3"><dt className="text-ink-mute">الفرع</dt><dd className="font-semibold">{c.branch || '—'}</dd></div>
            <div className="flex flex-col gap-1"><dt className="text-ink-mute">العنوان</dt><dd className="font-semibold leading-relaxed">{c.address || '—'}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-mute">الإجمالي</dt><dd className="num font-bold">{Math.round(Number(order?.total) || 0)} ج.م (كاش)</dd></div>
          </dl>
          {mapsHref && (
            <a href={mapsHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-b2 font-bold text-red-600">
              افتح العنوان على خرائط جوجل
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 13v6H6V6h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>
            </a>
          )}
          {left != null && (
            <p className="mt-4 border-t border-line pt-3 text-cap text-ink-mute">
              اللينك ده للطلب ده بس، وبيقفل بعد {fmtLeft(left)}.
            </p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button variant="primary" onClick={begin} disabled={busy}>
            {stage === 'heading' ? 'إعادة تشغيل المشاركة' : 'ابدأ التوصيل'}
          </Button>
          <Button variant="yellow" onClick={arrived} disabled={busy || stage === 'arrived'}>
            وصلت للعميل
          </Button>
        </div>
        {watching && (
          <button onClick={stopShare} className="mt-2 text-cap font-semibold text-ink-mute underline">وقّف مشاركة الموقع</button>
        )}
        {err && <p className="mt-3 text-b2 font-semibold text-red-600" role="alert">{err}</p>}

        {pos && (
          <div className="mt-5">
            <LiveMap center={pos} zoom={16} markers={[{ lat: pos.lat, lng: pos.lng, tone: '#C8102E', label: 'مكانك' }]} height={200} />
            <p className="mt-2 text-cap text-ink-mute">
              {watching ? 'موقعك بيتبعت للعميل كل ١٠ ثواني، وبيوقف لوحده لما اللينك يخلص أو تسجّل الوصول.' : 'مشاركة الموقع متوقفة.'}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
