/**
 * Offer helpers — one shape for offers whether they come from Firestore or the
 * bundled fallback.
 *
 * Two kinds of offer share the same document:
 *   type: 'bundle'   — a meal built from menu items (items[] + price). Its own tray line.
 *   type: 'discount' — a cut price on menu items (targetIds[] + price per unit).
 *                      The affected product cards show the offer tag + old price.
 */

export const DEFAULT_OFFER_IMG = '/images/table-spread.webp'

export function offerTitle(o) {
  return o.title || o.name || 'عرض'
}

export function offerImage(o) {
  return o.img || o.image || DEFAULT_OFFER_IMG
}

export function offerItems(o) {
  return Array.isArray(o.items) ? o.items : []
}

export function isDiscount(o) {
  if (o.type === 'discount') return true
  if (o.type === 'bundle') return false
  // legacy docs: a discount is the one that names target products instead of items
  return offerItems(o).length === 0 && Array.isArray(o.targetIds) && o.targetIds.length > 0
}

export function itemsSum(o) {
  return offerItems(o).reduce((s, l) => s + (Number(l.price) || 0) * (Number(l.qty) || 1), 0)
}

export function offerPriceOf(o) {
  return Number(o.price) || 0
}

/** Old price: what the restaurant typed, else the sum of the items in the bundle. */
export function oldPriceOf(o) {
  const manual = Number(o.oldPrice)
  if (manual > 0) return manual
  return itemsSum(o)
}

function dayValue(v, endOfDay) {
  if (!v) return null
  if (typeof v === 'string') {
    const d = new Date(v.length <= 10 ? `${v}T${endOfDay ? '23:59:59' : '00:00:00'}` : v)
    return Number.isNaN(d.getTime()) ? null : d.getTime()
  }
  if (typeof v?.toDate === 'function') return v.toDate().getTime()
  if (typeof v?.seconds === 'number') return v.seconds * 1000
  if (typeof v === 'number') return v
  return null
}

/** An offer is live when it is switched on and today is inside its window. */
export function isLive(o, now = Date.now()) {
  if (!o) return false
  if (o.active === false || o.available === false) return false
  const start = dayValue(o.startAt, false)
  const end = dayValue(o.endAt, true)
  if (start && now < start) return false
  if (end && now > end) return false
  return true
}

/** The cheapest live discount that targets one menu item. */
export function discountForItem(itemId, offers) {
  if (!itemId) return null
  let best = null
  for (const o of offers) {
    if (!isDiscount(o)) continue
    if (!Array.isArray(o.targetIds) || !o.targetIds.includes(itemId)) continue
    const p = offerPriceOf(o)
    if (!(p > 0)) continue
    if (!best || p < offerPriceOf(best)) best = o
  }
  return best
}

/** The sale price for one menu item, when a live discount makes it cheaper. */
export function salePriceFor(item, offers) {
  if (!item?.id) return null
  const offer = discountForItem(item.id, offers)
  if (!offer) return null
  const base = Number(item.price) || 0
  const price = offerPriceOf(offer)
  if (!(price > 0) || price >= base) return null
  return { price, oldPrice: base, offer }
}

export function sortOffers(list) {
  return [...list].sort((a, b) => (Number(a.sort) || 99) - (Number(b.sort) || 99))
}

/** Normalise an admin draft into the document we store. */
export function toOfferDoc(draft) {
  const type = draft.type === 'discount' ? 'discount' : 'bundle'
  const items = type === 'bundle'
    ? (draft.items || []).map((l) => ({
        id: l.id,
        name: l.name || '',
        price: Number(l.price) || 0,
        qty: Number(l.qty) || 1,
      }))
    : []
  const targetIds = type === 'discount'
    ? (draft.items || []).map((l) => l.id).filter(Boolean)
    : []
  return {
    type,
    title: (draft.title || '').trim(),
    desc: (draft.desc || '').trim(),
    badge: (draft.badge || '').trim(),
    img: (draft.img || '').trim() || DEFAULT_OFFER_IMG,
    price: Number(draft.price) || 0,
    oldPrice: Number(draft.oldPrice) || 0,
    items,
    targetIds,
    active: draft.active !== false,
    startAt: draft.startAt || '',
    endAt: draft.endAt || '',
    sort: Number(draft.sort) || 10,
  }
}
