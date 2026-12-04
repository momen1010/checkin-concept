/**
 * Upsell logic — suggest only what the order is still missing.
 *
 * Every item carries a set of tags (what it is / what it contains). Meals and
 * offers list their contents in `desc` or in their `items`, so the same tag
 * scan works for both: once a family meal is in the tray, fries / coleslaw /
 * bread / strips / rice stop being suggested.
 */

const KEYWORDS = [
  ['استربس', 'strips'],
  ['بطاطس', 'fries'],
  ['كولسلو', 'coleslaw'],
  ['عيش', 'bread'],
  ['أرز', 'rice'],
  ['ارز', 'rice'],
  ['صوص', 'sauce'],
  ['شيدر', 'cheese'],
  ['موهيتو', 'drink'],
  ['كولا', 'drink'],
  ['مياه', 'drink'],
  ['عصير', 'drink'],
  ['شيك', 'drink'],
  ['مشروب', 'drink'],
  ['آيس', 'icecream'],
  ['ايس كريم', 'icecream'],
  ['جيلاتي', 'icecream'],
  ['برجر', 'burger'],
  ['راب', 'wrap'],
  ['فراخ', 'chicken'],
  ['تشيكن', 'chicken'],
  ['فراید', 'chicken'],
]

const ID_TAGS = [
  [/^ice-/, 'icecream'],
  [/^shake-/, 'drink'],
  [/mojito|splash|passion|pineapple|strawberry-blue|tropical/, 'drink'],
  [/^v-cola$|^water$/, 'drink'],
  [/sauce|ranch|toum/, 'sauce'],
  [/fries|malino/, 'fries'],
  [/^coleslaw$/, 'coleslaw'],
  [/^bread$/, 'bread'],
  [/^rice$/, 'rice'],
]

/** Tags for one item: explicit `tags` win, then id rules, then the words in its text. */
export function tagsFor(item) {
  if (!item) return []
  if (Array.isArray(item.tags) && item.tags.length) return item.tags
  const out = new Set()
  const id = String(item.id || '')
  for (const [re, tag] of ID_TAGS) if (re.test(id)) out.add(tag)
  const text = `${item.name || ''} ${item.desc || ''}`
  for (const [word, tag] of KEYWORDS) if (text.includes(word)) out.add(tag)
  if (item.cat === 'family') out.add('meal')
  return [...out]
}

/** Everything the current tray already covers, meals included. */
export function includedTags(list) {
  const tags = new Set()
  for (const { item } of list) {
    const own = Array.isArray(item.includes) && item.includes.length ? item.includes : tagsFor(item)
    own.forEach((t) => tags.add(t))
  }
  return tags
}

const LIGHT = ['drink', 'icecream', 'sauce']

/** What a customer most often still wants, cheapest first inside each group. */
const RANK_SMALL = { fries: 0, coleslaw: 1, bread: 2, drink: 3, sauce: 4, icecream: 5 }
const RANK_BIG = { drink: 0, icecream: 1, sauce: 2 }
const rankOf = (tags, big) => {
  const rank = big ? RANK_BIG : RANK_SMALL
  for (const t of Object.keys(rank)) if (tags.includes(t)) return rank[t]
  return 9
}
const UPSELL_CATS = ['extras', 'sides', 'refreshers', 'drinks', 'icecream']
const MAX_PRICE = 70

/**
 * pickUpsells — the small extras still worth suggesting.
 * Large orders only get drinks / ice cream / sauce.
 */
export function pickUpsells(list, menu, limit = 4) {
  const inCart = new Set(list.map(({ item }) => item.id))
  const included = includedTags(list)
  const qty = list.reduce((s, { qty }) => s + qty, 0)
  const bigOrder = qty >= 3

  return (menu || [])
    .filter((i) => !inCart.has(i.id))
    .filter((i) => UPSELL_CATS.includes(i.cat))
    .filter((i) => (Number(i.price) || 0) <= MAX_PRICE)
    .map((i) => ({ item: i, tags: tagsFor(i) }))
    .filter(({ tags }) => {
      if (tags.some((t) => included.has(t))) return false
      if (bigOrder && !tags.some((t) => LIGHT.includes(t))) return false
      return true
    })
    .sort((a, b) => rankOf(a.tags, bigOrder) - rankOf(b.tags, bigOrder) || (Number(a.item.price) || 0) - (Number(b.item.price) || 0))
    .reduce((out, { item, tags }) => {
      // one potato / one slaw / one bread is enough
      const group = ['fries', 'coleslaw', 'bread'].find((t) => tags.includes(t))
      if (group && out.groups.has(group)) return out
      if (group) out.groups.add(group)
      if (out.items.length < limit) out.items.push(item)
      return out
    }, { items: [], groups: new Set() })
    .items
}
