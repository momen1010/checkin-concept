import { useEffect, useRef, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Button from '@/design/components/Button.jsx'
import Badge from '@/design/components/Badge.jsx'
import LiveMap from '@/components/LiveMap.jsx'
import { db } from '@/lib/firebase.js'
import { distanceMeters, etaMinutes, kmLabel } from '@/lib/geo.js'
import { orderStatuses } from '@/config/site.js'
import { useTray } from '@/features/tray/TrayContext.jsx'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-4 py-2.5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

const LAST_ORDER_KEY = 'checkin-last-order'

/** Track — public order tracking by tracking code + phone: live status,
 *  the driver's position on a map, and a system notification when it moves. */
export default function Track() {
  const [code, setCode] = useState('')
  const [phone, setPhone] = useState('')
  const [state, setState] = useState({ status: 'idle', data: null })
  const [lastOrder, setLastOrder] = useState(null)
  const [driver, setDriver] = useState(null)
  const [myPos, setMyPos] = useState(null)
  const [geoMsg, setGeoMsg] = useState('')
  const [perm, setPerm] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported')
  const prevStatus = useRef(null)
  const { add, setOpen } = useTray()

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_ORDER_KEY)
      if (raw) setLastOrder(JSON.parse(raw))
    } catch { /* ignore */ }
  }, [])

  const trackId = code.trim().toUpperCase()

  const fetchStatus = async (trackCode, userPhone) => {
    const { doc, getDoc } = await import('firebase/firestore')
    const snap = await getDoc(doc(db, 'track', trackCode.trim().toUpperCase()))
    if (!snap.exists()) return null
    const data = snap.data()
    // last 10 digits, so +201119346488 and 01119346488 match
    const clean = (v) => String(v || '').replace(/\D/g, '').slice(-10)
    if (clean(data.phone || '') !== clean(userPhone.trim())) return null
    return data
  }

  const lookup = async (e) => {
    e.preventDefault()
    if (!db || state.status === 'loading') return
    setState({ status: 'loading', data: null })
    try {
      const data = await fetchStatus(code, phone)
      prevStatus.current = data?.status || null
      setState(data ? { status: 'found', data } : { status: 'notfound', data: null })
    } catch {
      setState({ status: 'error', data: null })
    }
  }

  const notifyStatus = async (statusId) => {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    const name = orderStatuses.find((o) => o.id === statusId)?.name || statusId
    const body = `طلبك بقى: ${name}`
    try {
      const reg = await navigator.serviceWorker?.ready
      if (reg?.showNotification) {
        await reg.showNotification('تشك-إن', {
          body, icon: '/images/icon-192.png', badge: '/images/icon-192.png',
          dir: 'rtl', lang: 'ar', tag: 'checkin-order',
        })
      } else {
        new Notification('تشك-إن', { body, icon: '/images/icon-192.png' })
      }
    } catch { /* notification blocked */ }
  }

  const enableNotify = async () => {
    try {
      const p = await Notification.requestPermission()
      setPerm(p)
      if (p === 'granted') notifyStatus(state.data?.status || 'new')
    } catch { setPerm('denied') }
  }

  // live status while the customer is watching + notification on every change
  useEffect(() => {
    if (state.status !== 'found' || !db) return undefined
    let alive = true
    let stop = () => {}
    import('firebase/firestore').then(({ doc, onSnapshot }) => {
      if (!alive) return
      stop = onSnapshot(
        doc(db, 'track', trackId),
        (snap) => {
          if (!snap.exists()) return
          const next = snap.data()
          setState((s) => (s.status === 'found' ? { status: 'found', data: { ...s.data, ...next } } : s))
          if (prevStatus.current && next.status && next.status !== prevStatus.current) {
            notifyStatus(next.status)
          }
          prevStatus.current = next.status || prevStatus.current
        },
        () => { /* keep the last known status */ },
      )
    })
    return () => { alive = false; stop() }
  }, [state.status, trackId])

  // the driver's live position, when the order is out for delivery
  useEffect(() => {
    if (state.status !== 'found' || !db) return undefined
    let alive = true
    let stop = () => {}
    import('firebase/firestore').then(({ doc, onSnapshot }) => {
      if (!alive) return
      stop = onSnapshot(
        doc(db, 'deliveries', trackId),
        (snap) => setDriver(snap.exists() ? snap.data() : null),
        () => {},
      )
    })
    return () => { alive = false; stop() }
  }, [state.status, trackId])

  const shareMyLocation = () => {
    if (!navigator.geolocation) { setGeoMsg('المتصفح مش بيدعم تحديد الموقع.'); return }
    setGeoMsg('بنجيب موقعك…')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setMyPos({ lat: p.coords.latitude, lng: p.coords.longitude })
        setGeoMsg('')
      },
      () => setGeoMsg('مش قادرين نجيب موقعك — اسمح بالوصول للموقع.'),
      { enableHighAccuracy: true, timeout: 15000 },
    )
  }

  const reorder = () => {
    if (!lastOrder?.lines?.length) return
    for (const line of lastOrder.lines) {
      for (let i = 0; i < (line.qty || 1); i += 1) add(line)
    }
    setOpen(true)
  }

  const statusName = (id) => orderStatuses.find((o) => o.id === id)?.name || id
  const statusIdx = (id) => Math.max(0, orderStatuses.findIndex((o) => o.id === id))

  // the driver's own taps move the timeline too, so the customer sees "في الطريق"
  // the moment the driver starts — without waiting for the owner to change the status
  const rawStatus = state.data?.status || 'new'
  const driverStatus = driver?.stage === 'arrived' ? 'done' : driver?.stage === 'heading' ? 'on-way' : null
  const shownStatus =
    rawStatus === 'cancelled' || !driverStatus || statusIdx(rawStatus) >= statusIdx(driverStatus)
      ? rawStatus
      : driverStatus
  const steps = orderStatuses.filter((o) => o.id !== 'cancelled')

  const driverPos = driver && Number.isFinite(Number(driver.lat)) ? { lat: Number(driver.lat), lng: Number(driver.lng) } : null
  const meters = driverPos && myPos ? distanceMeters(driverPos, myPos) : null
  const markers = []
  if (driverPos) markers.push({ lat: driverPos.lat, lng: driverPos.lng, tone: '#B61115', label: 'السواق' })
  if (myPos) markers.push({ lat: myPos.lat, lng: myPos.lng, tone: '#1D6B3A', label: 'مكانك' })

  return (
    <main className="bg-cream py-section">
      <div className="shell max-w-xl">
        <SectionHeading
          eyebrow="تتبع الطلب"
          title="فين طلبك؟"
          lead="اكتب رقم المتابعة اللي ظهر لك بعد تأكيد الطلب ورقم موبايلك."
        />
        <form onSubmit={lookup} className="mt-8 space-y-3 rounded-lg border border-line bg-paper p-5 shadow-sm">
          <div>
            <label htmlFor="trk-code" className="mb-1 block text-b2 font-semibold">رقم المتابعة</label>
            <input id="trk-code" className={inputCls} value={code} onChange={(e) => setCode(e.target.value)} placeholder="مثال: K7P2QX" dir="ltr" autoComplete="off" />
          </div>
          <div>
            <label htmlFor="trk-phone" className="mb-1 block text-b2 font-semibold">رقم الموبايل</label>
            <input id="trk-phone" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" inputMode="tel" dir="ltr" autoComplete="tel" />
          </div>
          <Button variant="primary" type="submit" disabled={code.trim().length < 4 || phone.trim().length < 8 || state.status === 'loading'} className="w-full">
            {state.status === 'loading' ? 'بندور…' : 'شوف حالة الطلب'}
          </Button>
          {state.status === 'notfound' && (
            <p className="text-center text-cap font-semibold text-red-600" role="alert">الطلب ده مش موجود — اتأكد من رقم المتابعة ورقم الموبايل.</p>
          )}
          {state.status === 'error' && (
            <p className="text-center text-cap font-semibold text-red-600" role="alert">حصلت مشكلة — جرّب تاني.</p>
          )}
        </form>

        {state.status === 'found' && (
          <div className="mt-6 rounded-lg border border-line bg-paper p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-h2 font-extrabold">حالة الطلب</h2>
              <Badge tone="yellow">{statusName(shownStatus)}</Badge>
            </div>

            {/* progress track */}
            <div className="mt-6">
              <div className="relative h-1.5 rounded-pill bg-cream">
                <div
                  className="absolute inset-y-0 start-0 rounded-pill bg-red-600 transition-all duration-3 ease-out"
                  style={{ width: `${((statusIdx(shownStatus) + 1) / steps.length) * 100}%` }}
                />
              </div>
              <ol className="mt-4 grid grid-cols-4 gap-1 text-center">
                {steps.map((o, i) => {
                  const active = i <= statusIdx(shownStatus)
                  return (
                    <li key={o.id} className="flex flex-col items-center gap-1.5">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-display text-cap font-bold ${active ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-mute'}`}>
                        {i + 1}
                      </span>
                      <span className={`text-cap font-semibold ${active ? 'text-ink' : 'text-ink-mute'}`}>{o.name}</span>
                    </li>
                  )
                })}
              </ol>
              <p className="mt-4 text-center text-cap text-ink-mute">الصفحة بتتحدّث لوحدها — سيبها مفتوحة.</p>
            </div>

            {perm !== 'granted' && perm !== 'unsupported' && (
              <button onClick={enableNotify} className="mt-4 w-full rounded-pill border border-line bg-cream px-4 py-2.5 text-b2 font-bold text-ink transition-colors hover:border-red-600">
                {perm === 'denied' ? 'الإشعارات متقفلة من إعدادات المتصفح' : 'فعّل الإشعارات — نبلّغك أول ما الطلب يتحرك'}
              </button>
            )}
            {perm === 'granted' && (
              <p className="mt-4 text-center text-cap font-semibold text-green-700">الإشعارات مفعّلة — هنبلّغك أول ما الطلب يتحرك.</p>
            )}

            {state.data.status === 'cancelled' && (
              <p className="mt-3 text-b2 font-semibold text-red-600">الطلب اتلغى — كلمنا على <a href="tel:01140333302" className="num underline" dir="ltr">01140333302</a>.</p>
            )}
          </div>
        )}

        {state.status === 'found' && (driverPos || driver?.stage) && (
          <div className="mt-4 rounded-lg border border-line bg-paper p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-h3 font-bold">
                {driver?.stage === 'arrived' ? 'السواق وصل' : 'السواق في الطريق'}
              </h3>
              <Badge tone={driver?.stage === 'arrived' ? 'green' : 'red'}>
                {driver?.stage === 'arrived' ? 'وصل' : 'ماشي'}
              </Badge>
            </div>
            {driverPos ? (
              <>
                <div className="mt-3">
                  <LiveMap center={driverPos} zoom={15} markers={markers} height={220} />
                </div>
                {meters != null ? (
                  <p className="mt-3 text-b2 font-semibold">
                    السواق على بعد <span className="num">{kmLabel(meters)}</span> — تقريبًا{' '}
                    <span className="num">{etaMinutes(meters)}</span> دقيقة.
                  </p>
                ) : (
                  <button onClick={shareMyLocation} className="mt-3 rounded-pill border border-line bg-cream px-4 py-2 text-b2 font-bold">
                    شارك موقعك عشان نعرف السواق قرب منك قد إيه
                  </button>
                )}
                {geoMsg && <p className="mt-2 text-cap text-ink-mute">{geoMsg}</p>}
                <p className="mt-2 text-cap text-ink-mute">موقع السواق بيتحدّث كل ١٠ ثواني تقريبًا.</p>
              </>
            ) : (
              <p className="mt-2 text-b2 text-ink-soft">السواق لسه بيفتح اللينك — استنى لحظة وهتلاقي مكانه على الخريطة.</p>
            )}
          </div>
        )}

        {lastOrder?.lines?.length > 0 && (
          <div className="mt-4 rounded-lg border border-dashed border-line bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-h3 font-bold">اطلب تاني</p>
                <p className="mt-1 text-b2 text-ink-mute">
                  آخر طلب ليك: {lastOrder.lines.map((l) => `${l.name} ×${l.qty}`).join(' + ')}
                </p>
              </div>
              <Button size="sm" variant="yellow" onClick={reorder}>حطّه في السلة</Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
