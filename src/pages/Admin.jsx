import { useEffect, useMemo, useState } from 'react'
import { db, isFirebaseConfigured } from '@/lib/firebase.js'
import Button from '@/design/components/Button.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Badge from '@/design/components/Badge.jsx'
import { orderStatuses } from '@/config/site.js'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-3 py-2 font-body text-b2 text-ink focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'

/** Admin — Firebase Auth-protected dashboard: menu, offers, orders. */
export default function Admin() {
  const [auth, setAuth] = useState({ state: 'loading', user: null })
  const [login, setLogin] = useState({ email: '', password: '', error: '', busy: false })
  const [tab, setTab] = useState('orders')

  useEffect(() => {
    if (!db) { setAuth({ state: 'off', user: null }); return undefined }
    let un = () => {}
    import('firebase/auth').then(({ getAuth, onAuthStateChanged }) => {
      un = onAuthStateChanged(getAuth(), (user) => setAuth({ state: user ? 'in' : 'out', user }))
    })
    return () => un()
  }, [])

  const signIn = async () => {
    setLogin((l) => ({ ...l, busy: true, error: '' }))
    try {
      const { getAuth, signInWithEmailAndPassword } = await import('firebase/auth')
      await signInWithEmailAndPassword(getAuth(), login.email.trim(), login.password)
    } catch {
      setLogin((l) => ({ ...l, busy: false, error: 'بيانات الدخول غلط — جرّب تاني.' }))
      return
    }
    setLogin((l) => ({ ...l, busy: false }))
  }

  const signOut = async () => {
    const { getAuth, signOut } = await import('firebase/auth')
    await signOut(getAuth())
  }

  if (auth.state === 'loading') {
    return <div className="shell py-section text-center text-b1 text-ink-mute">بيحمّل…</div>
  }
  if (!isFirebaseConfigured) {
    return <div className="shell py-section text-center text-b1 text-ink-mute">فايربيز مش متظبط على النسخة دي.</div>
  }
  if (auth.state !== 'in') {
    return (
      <div className="shell flex min-h-[70vh] items-center justify-center py-section">
        <div className="w-full max-w-sm rounded-lg border border-line bg-cream p-8 shadow-sm">
          <h1 className="font-display text-d3 font-extrabold">لوحة التحكم</h1>
          <p className="mt-1 text-b2 text-ink-mute">دخول إدارة المطعم بس.</p>
          <form
            className="mt-6 space-y-3"
            onSubmit={(e) => { e.preventDefault(); signIn() }}
          >
            <input className={inputCls} type="email" dir="ltr" placeholder="الإيميل" autoComplete="username"
              value={login.email} onChange={(e) => setLogin((l) => ({ ...l, email: e.target.value }))} />
            <input className={inputCls} type="password" dir="ltr" placeholder="الباسورد" autoComplete="current-password"
              value={login.password} onChange={(e) => setLogin((l) => ({ ...l, password: e.target.value }))} />
            {login.error && <p className="text-cap font-semibold text-red-600" role="alert">{login.error}</p>}
            <Button className="w-full" disabled={login.busy || !login.email || !login.password}>
              {login.busy ? '…' : 'ادخل'}
            </Button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="shell py-section">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-d3 font-extrabold">لوحة التحكم</h1>
        <div className="flex items-center gap-2">
          <div className="flex rounded-pill border border-line bg-cream p-1">
            {[['orders', 'الطلبات'], ['menu', 'المنيو'], ['offers', 'العروض']].map(([id, name]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`rounded-pill px-4 py-2 font-display text-b2 font-bold transition-colors ${tab === id ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'}`}
              >
                {name}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>اخرج</Button>
        </div>
      </div>
      {tab === 'orders' && <OrdersAdmin />}
      {tab === 'menu' && <MenuAdmin />}
      {tab === 'offers' && <OffersAdmin />}
    </div>
  )
}

function useCollection(coll) {
  const [docs, setDocs] = useState(null)
  const reload = () =>
    import('firebase/firestore').then(({ collection, getDocs, orderBy, query }) =>
      getDocs(query(collection(db, coll), orderBy(coll === 'orders' ? 'createdAt' : 'sort', 'desc'))),
    )
      .then((snap) => setDocs(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setDocs([]))
  useEffect(() => { reload() }, [coll]) // eslint-disable-line
  return { docs, reload }
}

function OrdersAdmin() {
  const { docs, reload } = useCollection('orders')
  const setStatus = async (id, status) => {
    const { doc, updateDoc, setDoc, serverTimestamp } = await import('firebase/firestore')
    await updateDoc(doc(db, 'orders', id), { status })
    const order = docs?.find((d) => d.id === id)
    if (order?.trackCode) {
      await setDoc(doc(db, 'track', order.trackCode), { status, updatedAt: serverTimestamp() }, { merge: true })
    }
    reload()
  }
  if (!docs) return <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>
  if (!docs.length) return <p className="mt-8 text-b1 text-ink-mute">مفيش طلبات لسه.</p>
  return (
    <div className="mt-8 space-y-3">
      {docs.map((o) => (
        <div key={o.id} className="rounded-lg border border-line bg-cream p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="num font-display text-h3 font-extrabold">#{o.id.slice(0, 6)}</span>
              <span className="ms-3 text-b2 text-ink-mute">{o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString('ar-EG') : ''}</span>
            </div>
            <select
              className={inputCls + ' w-auto'}
              value={o.status || 'new'}
              onChange={(e) => setStatus(o.id, e.target.value)}
              aria-label="حالة الطلب"
            >
              {orderStatuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <ul className="mt-3 space-y-1 text-b2 text-ink-soft">
            {(o.lines || []).map((l, i) => <li key={i}>• {l.name} ×{l.qty} — {l.price * l.qty} ج.م</li>)}
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-b2">
            <span>الإجمالي: <span className="num font-bold">{o.total}</span> ج.م</span>
            {o.customer && (
              <span className="text-ink-soft">
                {o.customer.name} — <span dir="ltr">{o.customer.phone}</span>
                {o.customer.address ? ` — ${o.customer.address}` : ''}
                {o.customer.notes ? ` — ${o.customer.notes}` : ''}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function EditableItems({ coll, docs, reload, fields }) {
  const [drafts, setDrafts] = useState({})
  const [busy, setBusy] = useState(null)
  const get = (d, k) => (drafts[d.id]?.[k] ?? d[k] ?? '')
  const set = (d, k, v) => setDrafts((s) => ({ ...s, [d.id]: { ...s[d.id], [k]: v } }))
  const dirty = (d) => drafts[d.id] && Object.keys(drafts[d.id]).length > 0
  const save = async (d) => {
    setBusy(d.id)
    const { doc, updateDoc } = await import('firebase/firestore')
    const patch = { ...drafts[d.id] }
    if (patch.price !== undefined) patch.price = Number(patch.price) || 0
    if (patch.sort !== undefined) patch.sort = Number(patch.sort) || 0
    await updateDoc(doc(db, coll, d.id), patch)
    setDrafts((s) => { const n = { ...s }; delete n[d.id]; return n })
    setBusy(null)
    reload()
  }
  const toggle = async (d, k) => {
    const { doc, updateDoc } = await import('firebase/firestore')
    await updateDoc(doc(db, coll, d.id), { [k]: !d[k] })
    reload()
  }
  return (
    <div className="mt-8 space-y-3">
      {docs.map((d) => (
        <div key={d.id} className="rounded-lg border border-line bg-cream p-5">
          <div className="flex flex-wrap items-center gap-3">
            <img src={d.img} alt="" className="h-14 w-14 rounded-md object-cover" />
            {fields.map(([k, label, w]) => (
              <label key={k} className={`block ${w || 'flex-1'} min-w-28`}>
                <span className="mb-1 block text-cap font-semibold text-ink-mute">{label}</span>
                <input className={inputCls} value={get(d, k)} onChange={(e) => set(d, k, e.target.value)} />
              </label>
            ))}
            <label className="flex items-center gap-2 text-b2 font-semibold">
              <input type="checkbox" checked={d.available !== false} onChange={() => toggle(d, 'available')} />
              متاح
            </label>
            <Button size="sm" variant={dirty(d) ? 'primary' : 'outline'} disabled={!dirty(d) || busy === d.id} onClick={() => save(d)}>
              {busy === d.id ? '…' : 'احفظ'}
            </Button>
          </div>
          <label className="mt-3 block">
            <span className="mb-1 block text-cap font-semibold text-ink-mute">الوصف</span>
            <input className={inputCls} value={get(d, 'desc')} onChange={(e) => set(d, 'desc', e.target.value)} />
          </label>
        </div>
      ))}
    </div>
  )
}

function MenuAdmin() {
  const { docs, reload } = useCollection('menu')
  if (!docs) return <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>
  return <EditableItems coll="menu" docs={docs} reload={reload} fields={[['name', 'الاسم', 'flex-1'], ['price', 'السعر', 'w-24'], ['badge', 'بادج', 'w-28']]} />
}

function OffersAdmin() {
  const { docs, reload } = useCollection('offers')
  if (!docs) return <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>
  const sorted = useMemo(() => [...docs].sort((a, b) => (a.family > b.family ? 1 : -1) || a.sort - b.sort), [docs])
  return (
    <div>
      <p className="mt-6 text-b2 text-ink-mute">عروض القرمشة والسيطرة — عدّل الاسم/الوصف/السعر أو وقّف العرض.</p>
      <EditableItems coll="offers" docs={sorted} reload={reload} fields={[['name', 'الاسم', 'flex-1'], ['price', 'السعر', 'w-24']]} />
    </div>
  )
}
