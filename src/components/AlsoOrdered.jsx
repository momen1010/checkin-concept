import { useEffect, useMemo, useState } from 'react'
import { egp } from '@/design/components/PriceTag.jsx'
import { loadInsights } from '@/lib/insights.js'

/**
 * AlsoOrdered — "اللي طلبوا ده طلبوا كمان", built from real order history.
 * Hides itself when there is no real co-order data or nothing new to suggest.
 */
export default function AlsoOrdered({ list = [], menu = [], onAdd }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    let alive = true
    loadInsights().then((d) => { if (alive) setData(d) }).catch(() => {})
    return () => { alive = false }
  }, [])

  const { suggestions, fromPairs } = useMemo(() => {
    if (!data || !list.length) return { suggestions: [], fromPairs: false }
    const inCart = new Set(list.map((l) => l.item?.id))
    const byId = new Map(menu.map((m) => [m.id, m]))
    const usable = (id) => {
      const item = byId.get(id)
      return item && item.available !== false && !item.sizes && !inCart.has(id) ? item : null
    }
    // 1) real co-orders: what customers actually bought with these items
    const score = new Map()
    for (const line of list) {
      for (const p of data.pairs?.[line.item?.id] || []) {
        if (usable(p.id)) score.set(p.id, (score.get(p.id) || 0) + p.n)
      }
    }
    const paired = [...score.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, n]) => ({ item: byId.get(id), n }))
      .slice(0, 2)
    if (paired.length) return { suggestions: paired, fromPairs: true }
    // 2) no co-order history yet: fall back to the real best sellers
    const top = (data.top || [])
      .filter((t) => usable(t.id))
      .map((t) => ({ item: byId.get(t.id), n: t.n }))
      .slice(0, 2)
    return { suggestions: top, fromPairs: false }
  }, [data, list, menu])

  if (!suggestions.length) return null

  const lead = list[0]?.item?.name

  return (
    <div className="mt-5 rounded-lg border border-accent/30 bg-accent/10 p-3">
      <p className="mb-2 text-cap font-bold text-ink-soft">
        {fromPairs ? `اللي طلبوا ${lead} طلبوا كمان` : 'الأكثر طلبًا عند الزباين'}
      </p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map(({ item, n }) => (
          <button
            key={item.id}
            onClick={() => onAdd(item)}
            className="inline-flex items-center gap-1.5 rounded-pill border border-red-600/40 bg-paper px-3 py-1.5 text-cap font-bold text-ink transition-colors duration-2 hover:border-red-600 hover:text-red-600"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
            {item.name}
            <span className="num">{egp(item.price)}</span>
            <span className="num rounded-pill bg-surface px-1.5 text-[10px] text-ink-mute">×{n}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
