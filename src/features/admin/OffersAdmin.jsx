import { useEffect, useMemo, useState } from 'react'
import Button from '@/design/components/Button.jsx'
import { db } from '@/lib/firebase.js'
import { offerImage, offerPriceOf, offerTitle, oldPriceOf, isLive, toOfferDoc } from '@/lib/offers.js'

const inputCls =
  'w-full rounded-md border border-line bg-paper px-3 py-2 font-body text-b2 text-ink focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20'
const labelCls = 'mb-1 block text-cap font-semibold text-ink-mute'

function useDocs(coll) {
  const [docs, setDocs] = useState(null)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!db) { setDocs([]); return undefined }
    let alive = true
    import('firebase/firestore')
      .then(({ collection, getDocs }) => getDocs(collection(db, coll)))
      .then((snap) => { if (alive) setDocs(snap.docs.map((d) => ({ id: d.id, ...d.data() }))) })
      .catch(() => { if (alive) setDocs([]) })
    return () => { alive = false }
  }, [coll, tick])
  return { docs, reload: () => setTick((t) => t + 1) }
}

const emptyDraft = () => ({
  id: null,
  type: 'bundle',
  title: '',
  desc: '',
  badge: 'عرض',
  img: '',
  price: '',
  oldPrice: '',
  startAt: '',
  endAt: '',
  sort: '10',
  active: true,
  items: [],
})

const dateInput = (v) => (typeof v === 'string' ? v.slice(0, 10) : '')

/** OffersAdmin — create / edit / switch off offers on the live site. */
export default function OffersAdmin() {
  const { docs, reload } = useDocs('offers')
  const { docs: menu } = useDocs('menu')
  const [draft, setDraft] = useState(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [pick, setPick] = useState({ id: '', qty: '1' })

  const sorted = useMemo(
    () => [...(docs || [])].sort((a, b) => (Number(a.sort) || 99) - (Number(b.sort) || 99)),
    [docs],
  )
  const menuById = useMemo(() => {
    const m = {}
    for (const it of menu || []) m[it.id] = it
    return m
  }, [menu])

  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target ? e.target.value : e }))

  const startNew = () => { setDraft(emptyDraft()); setMsg(''); setPick({ id: '', qty: '1' }) }
  const startEdit = (o) => {
    setDraft({
      id: o.id,
      type: o.type === 'discount' || (Array.isArray(o.targetIds) && o.targetIds.length) ? 'discount' : 'bundle',
      title: offerTitle(o),
      desc: o.desc || '',
      badge: o.badge || 'عرض',
      img: o.img || '',
      price: String(offerPriceOf(o) || ''),
      oldPrice: String(Number(o.oldPrice) || ''),
      startAt: dateInput(o.startAt),
      endAt: dateInput(o.endAt),
      sort: String(Number(o.sort) || 10),
      active: o.active !== false && o.available !== false,
      items: o.type === 'discount' || (Array.isArray(o.targetIds) && o.targetIds.length)
        ? (o.targetIds || []).map((id) => ({ id, name: menuById[id]?.name || id, price: menuById[id]?.price || 0, qty: 1 }))
        : (o.items || []).map((l) => ({ id: l.id, name: l.name, price: l.price, qty: l.qty || 1 })),
    })
    setMsg('')
    setPick({ id: '', qty: '1' })
  }

  const addPick = () => {
    if (!pick.id) return
    const item = menuById[pick.id]
    if (!item) return
    setDraft((d) => {
      const exists = d.items.find((l) => l.id === item.id)
      const items = d.type === 'discount'
        ? (exists ? d.items : [...d.items, { id: item.id, name: item.name, price: Number(item.price) || 0, qty: 1 }])
        : (exists
            ? d.items.map((l) => (l.id === item.id ? { ...l, qty: l.qty + (Number(pick.qty) || 1) } : l))
            : [...d.items, { id: item.id, name: item.name, price: Number(item.price) || 0, qty: Number(pick.qty) || 1 }])
      const autoOld = items.reduce((s, l) => s + (Number(l.price) || 0) * (Number(l.qty) || 1), 0)
      return {
        ...d,
        items,
        oldPrice: d.type === 'bundle' && !Number(d.oldPrice) ? String(autoOld) : d.oldPrice,
        img: d.img || item.img || '',
      }
    })
    setPick({ id: '', qty: '1' })
  }

  const removeLine = (id) => setDraft((d) => ({ ...d, items: d.items.filter((l) => l.id !== id) }))
  const setQty = (id, qty) => setDraft((d) => ({
    ...d,
    items: d.items.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Number(qty) || 1) } : l)),
  }))

  const bundleSum = (draft?.items || []).reduce((s, l) => s + (Number(l.price) || 0) * (Number(l.qty) || 1), 0)

  const save = async () => {
    if (!draft) return
    const body = toOfferDoc(draft)
    if (!body.title) { setMsg('اكتب اسم العرض الأول.'); return }
    if (!(body.price > 0)) { setMsg('حدد سعر العرض.'); return }
    if (!body.items.length && !body.targetIds.length) { setMsg('ضيف صنف واحد على الأقل للعرض.'); return }
    setBusy(true)
    setMsg('')
    try {
      const { collection, addDoc, doc, updateDoc } = await import('firebase/firestore')
      if (draft.id) await updateDoc(doc(db, 'offers', draft.id), body)
      else await addDoc(collection(db, 'offers'), { ...body, createdAt: new Date().toISOString() })
      setDraft(null)
      setMsg('اتحفظ العرض ✓')
      reload()
    } catch {
      setMsg('الحفظ فشل — اتأكد إنك داخل بحساب الإدارة.')
    }
    setBusy(false)
  }

  const toggleActive = async (o) => {
    const { doc, updateDoc } = await import('firebase/firestore')
    const next = o.active === false ? true : false
    await updateDoc(doc(db, 'offers', o.id), { active: next, available: next })
    reload()
  }

  const remove = async (o) => {
    // eslint-disable-next-line no-alert
    if (!window.confirm(`تحذف عرض «${offerTitle(o)}»؟`)) return
    const { doc, deleteDoc } = await import('firebase/firestore')
    try {
      await deleteDoc(doc(db, 'offers', o.id))
      setMsg('اتحذف العرض ✓')
      reload()
    } catch {
      setMsg('الحذف فشل — جرّب تاني.')
    }
  }

  return (
    <div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-b2 text-ink-mute">
          عروض المطعم: كومبو من أصناف بسعر عرض، أو خصم على أصناف معينة. اللي شغال بيظهر على الموقع فوراً.
        </p>
        <Button size="sm" onClick={startNew}>+ عرض جديد</Button>
      </div>

      {msg && <p className="mt-3 text-b2 font-semibold text-red-600" role="status">{msg}</p>}

      {draft && (
        <div className="mt-5 rounded-lg border-2 border-red-600/30 bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-h2 font-extrabold">{draft.id ? 'تعديل عرض' : 'عرض جديد'}</h3>
            <div className="flex rounded-pill border border-line bg-paper p-1">
              {[['bundle', 'كومبو / وجبة'], ['discount', 'خصم على أصناف']].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setDraft((d) => ({ ...d, type: id, items: [] }))}
                  className={`rounded-pill px-3 py-1.5 text-cap font-bold transition-colors ${draft.type === id ? 'bg-accent text-on-accent' : 'text-ink-soft hover:text-ink'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={labelCls}>اسم العرض</span>
              <input className={inputCls} value={draft.title} onChange={set('title')} placeholder="مثال: عرض العيلة" />
            </label>
            <label className="block">
              <span className={labelCls}>البادج (يظهر على الكارت)</span>
              <input className={inputCls} value={draft.badge} onChange={set('badge')} placeholder="عرض" />
            </label>
            <label className="block sm:col-span-2">
              <span className={labelCls}>الوصف</span>
              <input className={inputCls} value={draft.desc} onChange={set('desc')} placeholder="٩ قطع فراخ + بطاطس كبير + كولسلو" />
            </label>
            <label className="block">
              <span className={labelCls}>{draft.type === 'discount' ? 'سعر الصنف بعد الخصم' : 'سعر العرض'}</span>
              <input className={inputCls} value={draft.price} onChange={set('price')} inputMode="numeric" dir="ltr" placeholder="250" />
            </label>
            <label className="block">
              <span className={labelCls}>السعر قبل العرض (اختياري)</span>
              <input className={inputCls} value={draft.oldPrice} onChange={set('oldPrice')} inputMode="numeric" dir="ltr" placeholder={String(bundleSum || '')} />
            </label>
            <label className="block">
              <span className={labelCls}>يبدأ (اختياري)</span>
              <input className={inputCls} type="date" dir="ltr" value={draft.startAt} onChange={set('startAt')} />
            </label>
            <label className="block">
              <span className={labelCls}>ينتهي (اختياري)</span>
              <input className={inputCls} type="date" dir="ltr" value={draft.endAt} onChange={set('endAt')} />
            </label>
            <label className="block">
              <span className={labelCls}>صورة العرض (رابط)</span>
              <input className={inputCls} dir="ltr" value={draft.img} onChange={set('img')} placeholder="/images/table-spread.webp" />
            </label>
            <label className="block">
              <span className={labelCls}>الترتيب</span>
              <input className={inputCls} value={draft.sort} onChange={set('sort')} inputMode="numeric" dir="ltr" />
            </label>
          </div>

          <div className="mt-4 rounded-md border border-line bg-paper p-4">
            <p className="mb-2 text-b2 font-bold">
              {draft.type === 'discount' ? 'الأصناف اللي عليها الخصم' : 'أصناف الكومبو'}
            </p>
            <div className="flex flex-wrap items-end gap-2">
              <label className="block min-w-48 flex-1">
                <span className={labelCls}>اختار صنف من المنيو</span>
                <select className={inputCls} value={pick.id} onChange={(e) => setPick((p) => ({ ...p, id: e.target.value }))}>
                  <option value="">— اختار —</option>
                  {(menu || []).map((m) => (
                    <option key={m.id} value={m.id}>{m.name} — {m.price} ج.م</option>
                  ))}
                </select>
              </label>
              {draft.type === 'bundle' && (
                <label className="block w-24">
                  <span className={labelCls}>الكمية</span>
                  <input className={inputCls} value={pick.qty} onChange={(e) => setPick((p) => ({ ...p, qty: e.target.value }))} inputMode="numeric" dir="ltr" />
                </label>
              )}
              <Button size="sm" variant="outline" onClick={addPick} disabled={!pick.id}>ضيف</Button>
            </div>

            {draft.items.length > 0 && (
              <ul className="mt-3 space-y-2">
                {draft.items.map((l) => (
                  <li key={l.id} className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-b2">
                    <span className="min-w-0 flex-1 truncate">{l.name}</span>
                    {draft.type === 'bundle' ? (
                      <>
                        <input
                          className="w-16 rounded-md border border-line bg-paper px-2 py-1 text-center num"
                          value={l.qty}
                          onChange={(e) => setQty(l.id, e.target.value)}
                          inputMode="numeric"
                          dir="ltr"
                          aria-label={`كمية ${l.name}`}
                        />
                        <span className="num w-20 text-end text-ink-mute">{l.price * l.qty} ج.م</span>
                      </>
                    ) : (
                      <span className="num w-20 text-end text-ink-mute">{l.price} ج.م</span>
                    )}
                    <button onClick={() => removeLine(l.id)} aria-label={`شيل ${l.name}`} className="text-ink-mute hover:text-red-600">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18"/></svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {draft.type === 'bundle' && bundleSum > 0 && (
              <p className="mt-3 text-b2 text-ink-mute">
                مجموع الأصناف بالسعر العادي: <span className="num font-bold text-ink">{bundleSum}</span> ج.م
                {Number(draft.price) > 0 && Number(draft.price) < bundleSum && (
                  <> — العميل بيوفر <span className="num font-bold text-red-600">{bundleSum - Number(draft.price)}</span> ج.م</>
                )}
              </p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-b2 font-semibold">
              <input type="checkbox" checked={draft.active} onChange={() => setDraft((d) => ({ ...d, active: !d.active }))} />
              شغال على الموقع
            </label>
            <Button size="sm" onClick={save} disabled={busy}>{busy ? '…' : 'احفظ العرض'}</Button>
            <Button size="sm" variant="ghost" onClick={() => { setDraft(null); setMsg('') }} className="border border-line">إلغاء</Button>
          </div>
        </div>
      )}

      {!docs && <p className="mt-8 text-b1 text-ink-mute">بيحمّل…</p>}
      {docs && docs.length === 0 && <p className="mt-8 text-b1 text-ink-mute">مفيش عروض لسه — اعمل أول عرض.</p>}

      <div className="mt-6 space-y-3">
        {sorted.map((o) => {
          const live = isLive(o)
          const old = oldPriceOf(o)
          const price = offerPriceOf(o)
          return (
            <div key={o.id} className="rounded-lg border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center gap-3">
                <img src={offerImage(o)} alt="" className="h-14 w-14 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-h3 font-bold">{offerTitle(o)}</span>
                    <span className={`rounded-pill px-2 py-0.5 text-cap font-bold ${live ? 'bg-green-100 text-green-800' : 'bg-surface text-ink-mute border border-line'}`}>
                      {live ? 'شغال' : 'موقوف'}
                    </span>
                    <span className="rounded-pill border border-line px-2 py-0.5 text-cap text-ink-mute">
                      {o.type === 'discount' || (Array.isArray(o.targetIds) && o.targetIds.length) ? 'خصم أصناف' : 'كومبو'}
                    </span>
                  </div>
                  <p className="mt-1 text-b2 text-ink-soft">
                    <span className="num font-bold">{price}</span> ج.م
                    {old > price && <span className="num ms-2 text-ink-mute line-through">{old} ج.م</span>}
                    {o.endAt ? <span className="ms-3 text-cap text-ink-mute">لحد {String(o.endAt).slice(0, 10)}</span> : null}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => startEdit(o)}>تعديل</Button>
                <Button size="sm" variant="ghost" className="border border-line" onClick={() => toggleActive(o)}>
                  {o.active === false ? 'شغّله' : 'وقّفه'}
                </Button>
                <button onClick={() => remove(o)} aria-label={`احذف ${offerTitle(o)}`} className="text-ink-mute hover:text-red-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
