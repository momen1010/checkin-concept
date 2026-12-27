import { useEffect, useMemo, useState } from 'react'
import { db, isFirebaseConfigured } from '@/lib/firebase.js'
import Button from '@/design/components/Button.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Badge from '@/design/components/Badge.jsx'
import ItemImage from '@/design/components/ItemImage.jsx'
import { orderStatuses } from '@/config/site.js'
import OffersAdmin from '@/features/admin/OffersAdmin.jsx'
import OrdersAdmin from '@/features/admin/OrdersAdmin.jsx'

const ADMIN_EMAILS = ['momen@checkin-momen.app', 'memo70931@gmail.com']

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
        <div className="w-full max-w-sm rounded-lg border border-line bg-surface p-8 shadow-sm">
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

  // a driver (or any other) session must not look like an empty dashboard
  if (!ADMIN_EMAILS.includes((auth.user?.email || '').toLowerCase())) {
    return (
      <div className="shell flex min-h-[70vh] items-center justify-center py-section">
        <div className="w-full max-w-sm rounded-lg border border-line bg-surface p-8 text-center shadow-sm">
          <h1 className="font-display text-d3 font-extrabold">لوحة التحكم</h1>
          <p className="mt-2 text-b1 text-ink-soft">الحساب ده مش حساب إدارة.</p>
          <p className="mt-1 text-b2 text-ink-mute" dir="ltr">{auth.user?.email || auth.user?.uid || ''}</p>
          <Button className="mt-6 w-full" onClick={signOut}>اخرج وادخل بحساب الإدارة</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="shell py-section">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-d3 font-extrabold">لوحة التحكم</h1>
        <div className="flex items-center gap-2">
          <div className="flex rounded-pill border border-line bg-surface p-1">
            {[['orders', 'الطلبات'], ['menu', 'المنيو'], ['offers', 'العروض']].map(([id, name]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`rounded-pill px-4 py-2 font-display text-b2 font-bold transition-colors ${tab === id ? 'bg-accent text-on-accent' : 'text-ink-soft hover:text-ink'}`}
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
    // flip what the checkbox shows, not the raw field (older docs have no `available`)
    const current = k === 'available' ? d.available !== false : Boolean(d[k])
    await updateDoc(doc(db, coll, d.id), { [k]: !current })
    reload()
  }
  return (
    <div className="mt-8 space-y-3">
      {docs.map((d) => (
        <div key={d.id} className="rounded-lg border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center gap-3">
            <ItemImage src={d.img} name={d.name} className="h-14 w-14 rounded-md" />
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
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')

  // الاستيراد: بيكتب منيو الموقع (src/data/menu.js) على فايربيز كلها مرة واحدة،
  // وبعدها بيمسح أي صنف قديم مش موجود في المنيو الجديد. الأصناف اللي
  // عليها «راجع السعر» أو «راجع الاسم» هي اللي محتاجة مراجعة من صاحب المطعم.
  const importMenu = async () => {
    if (!db || busy) return
    setBusy(true)
    setNote('')
    try {
      const { doc, setDoc, deleteDoc } = await import('firebase/firestore')
      const { items } = await import('@/data/menu.js')
      for (let i = 0; i < items.length; i += 1) {
        const it = items[i]
        await setDoc(doc(db, 'menu', it.id), { ...it, img: '', sort: i }, { merge: true })
      }
      const keep = new Set(items.map((it) => it.id))
      let removed = 0
      for (const d of docs || []) {
        if (!keep.has(d.id)) { await deleteDoc(doc(db, 'menu', d.id)); removed += 1 }
      }
      // العروض القديمة كانت أصناف المحل القديم، فبتتشال مع الاستيراد
      const { collection, getDocs } = await import('firebase/firestore')
      const oldOffers = await getDocs(collection(db, 'offers'))
      let offersRemoved = 0
      for (const d of oldOffers.docs) { await deleteDoc(doc(db, 'offers', d.id)); offersRemoved += 1 }
      setNote(`اتنقل ${items.length} صنف من المنيو، واتمسح ${removed} صنف قديم و${offersRemoved} عرض قديم.`)
      reload()
    } catch {
      setNote('الاستيراد مكملش — جرّب تاني.')
    }
    setBusy(false)
  }

  if (!docs) return <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>
  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-paper p-4">
        <Button variant="outline" size="sm" onClick={importMenu} disabled={busy}>
          {busy ? 'بيستورد…' : 'استيراد منيو الموقع'}
        </Button>
        <span className="text-b2 text-ink-soft">بيكتب منيو الموقع على قاعدة البيانات، ويمسح الأصناف والعروض القديمة.</span>
        {note && <span className="w-full text-b2 font-semibold text-red-600">{note}</span>}
      </div>
      <EditableItems coll="menu" docs={docs} reload={reload} fields={[['name', 'الاسم', 'flex-1'], ['price', 'السعر', 'w-24'], ['badge', 'بادج', 'w-28']]} />
    </div>
  )
}
