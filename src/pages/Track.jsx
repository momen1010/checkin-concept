import { useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Button from '@/design/components/Button.jsx'
import Badge from '@/design/components/Badge.jsx'
import { db } from '@/lib/firebase.js'
import { orderStatuses } from '@/config/site.js'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-4 py-2.5 font-body text-b1 text-ink placeholder:text-ink-mute focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

/** Track — public order tracking by tracking code + phone. Reads only the
 *  `track` lookup doc (no personal data beyond what the customer typed). */
export default function Track() {
  const [code, setCode] = useState('')
  const [phone, setPhone] = useState('')
  const [state, setState] = useState({ status: 'idle', data: null })

  const lookup = async (e) => {
    e.preventDefault()
    if (!db || state.status === 'loading') return
    setState({ status: 'loading', data: null })
    try {
      const { doc, getDoc } = await import('firebase/firestore')
      const snap = await getDoc(doc(db, 'track', code.trim().toUpperCase()))
      if (!snap.exists()) {
        setState({ status: 'notfound', data: null })
        return
      }
      const data = snap.data()
      const clean = (v) => v.replace(/[\s-]/g, '')
      if (clean(data.phone || '') !== clean(phone.trim())) {
        setState({ status: 'notfound', data: null })
        return
      }
      setState({ status: 'found', data })
    } catch {
      setState({ status: 'error', data: null })
    }
  }

  const statusName = (id) => orderStatuses.find((o) => o.id === id)?.name || id
  const statusIdx = (id) => Math.max(0, orderStatuses.findIndex((o) => o.id === id))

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
              <Badge tone="yellow">{statusName(state.data.status)}</Badge>
            </div>
            <ol className="mt-5 space-y-0">
              {orderStatuses.filter((o) => o.id !== 'cancelled').map((o, i, arr) => {
                const active = i <= statusIdx(state.data.status)
                return (
                  <li key={o.id} className="flex items-center gap-3">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-display text-cap font-bold ${active ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-mute'}`}>
                      {i + 1}
                    </span>
                    <span className={`py-3 text-b1 font-semibold ${active ? 'text-ink' : 'text-ink-mute'}`}>{o.name}</span>
                    {i < arr.length - 1 && <span className="sr-only">ثم</span>}
                  </li>
                )
              })}
            </ol>
            {state.data.status === 'cancelled' && (
              <p className="mt-3 text-b2 font-semibold text-red-600">الطلب اتلغى — كلمنا على <a href="tel:01140333302" className="num underline" dir="ltr">01140333302</a>.</p>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
