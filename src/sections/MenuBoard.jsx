import { useMemo, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Tabs from '@/design/components/Tabs.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import SearchField from '@/design/components/SearchField.jsx'
import DishSheet from '@/design/components/DishSheet.jsx'
import Button from '@/design/components/Button.jsx'
import Reveal from '@/design/components/Reveal.jsx'
import { categories } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'

/** Skeleton rows while the menu is still empty (Firestore slow or offline). */
function SkeletonRow() {
  return (
    <div className="flex min-h-[7rem] animate-pulse items-center gap-3 rounded-lg border border-line bg-paper p-3 sm:gap-4">
      <div className="h-20 w-20 shrink-0 rounded-md bg-cream" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-2/3 rounded-pill bg-cream" />
        <div className="h-3 w-1/2 rounded-pill bg-cream" />
        <div className="h-3 w-1/3 rounded-pill bg-cream" />
      </div>
      <div className="h-11 w-11 shrink-0 rounded-pill bg-cream" />
    </div>
  )
}

/**
 * MenuBoard — searchable, tabbed menu grid.
 * `full` (menu page): instant search, spicy filter, result count, dish sheet,
 * empty state that points at the closest section.
 */
export default function MenuBoard({ full = false }) {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [spicyOnly, setSpicyOnly] = useState(false)
  const [sheetItem, setSheetItem] = useState(null)
  const tabs = useMemo(() => [{ id: 'all', name: 'الكل' }, ...categories], [])
  const { items } = useMenu()

  const needle = q.trim()
  const list = useMemo(() => {
    return items.filter((i) => {
      if (cat !== 'all' && i.cat !== cat) return false
      if (spicyOnly && !i.spicy) return false
      if (needle && !(`${i.name} ${i.desc}`.includes(needle))) return false
      return true
    })
  }, [items, cat, needle, spicyOnly])

  // where to send someone whose search found nothing: the section that shares
  // the most words with what they typed, then the first section with anything
  const suggestion = useMemo(() => {
    if (list.length || !needle) return null
    const words = needle.split(/\s+/).filter(Boolean)
    let best = null
    for (const c of categories) {
      const hits = items.filter((i) => i.cat === c.id && words.some((w) => `${i.name} ${i.desc}`.includes(w))).length
      const nameHit = words.some((w) => c.name.includes(w)) ? 1 : 0
      const score = hits + nameHit * 5
      if (score > 0 && (!best || score > best.score)) best = { id: c.id, name: c.name, score }
    }
    return best
  }, [list.length, needle, items, categories])

  return (
    <section aria-labelledby="board" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="المنيو"
          title="منيو الشريعي كامل"
          lead="اختار صنفك، حطه في السلة، وكمّل أوردرك في دقيقة."
        />

        {full && (
          <Reveal delay={0.05} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchField
              value={q}
              onChange={setQ}
              placeholder="دوّر على صنف… (باكيت، وينجز، شيك)"
              className="sm:max-w-sm sm:flex-1"
            />
            <button
              type="button"
              onClick={() => setSpicyOnly((s) => !s)}
              aria-pressed={spicyOnly}
              className={`inline-flex h-11 w-fit items-center gap-1.5 rounded-pill border-2 px-5 font-display text-b2 font-bold transition-all duration-2 ease-std ${
                spicyOnly
                  ? 'border-red-600 bg-red-600 text-white shadow-sm'
                  : 'border-line bg-paper text-ink hover:border-red-600/40'
              }`}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M12 2c1 4-4 5-4 10a4 4 0 0 0 8 0c0-2-1-3-1-3s-.5 2-1.5 2c-1 0-1.5-1-1.5-2C12 6 13.5 4 12 2z" />
              </svg>
              حار بس
            </button>
          </Reveal>
        )}

        <div
          className={
            full
              ? 'sticky top-[var(--ci-header)] z-30 -mx-[var(--ci-gutter)] mt-8 border-b border-line/70 bg-cream/95 px-[var(--ci-gutter)] py-2.5 backdrop-blur'
              : 'mt-8'
          }
        >
          <Tabs items={tabs} value={cat} onChange={setCat} />
        </div>

        {full && (
          <p className="mt-4 text-b2 text-ink-mute" role="status" aria-live="polite">
            <span className="num font-semibold text-ink">{list.length}</span> صنف
          </p>
        )}

        <div
          role="tabpanel"
          id={`panel-${cat}`}
          aria-labelledby={`tab-${cat}`}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {items.length === 0
            ? Array.from({ length: 6 }, (_, i) => <SkeletonRow key={i} />)
            : (full ? list : list.slice(0, 8)).map((item) => (
                <MenuItemCard key={item.id} item={item} layout="row" onOpen={setSheetItem} query={needle} />
              ))}
        </div>

        {full && items.length > 0 && list.length === 0 && (
          <div className="mt-6 rounded-lg border border-dashed border-line bg-paper p-8 text-center">
            <p className="font-display text-h2 font-extrabold">مفيش نتايج لـ «{needle}»</p>
            <p className="mt-2 text-b1 text-ink-soft">
              {suggestion
                ? `أقرب قسم للي بتدوّر عليه هو «${suggestion.name}».`
                : 'جرّب كلمة تانية، أو شوف المنيو كله.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {suggestion && (
                <Button variant="primary" size="sm" onClick={() => { setCat(suggestion.id); setQ('') }}>
                  افتح «{suggestion.name}»
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => { setQ(''); setSpicyOnly(false); setCat('all') }}>
                امسح الفلاتر
              </Button>
            </div>
          </div>
        )}

        {!full && (
          <Reveal className="mt-10 flex justify-center">
            <Button to="/menu" variant="outline" size="lg">شوف المنيو كامل ({items.length} صنف)</Button>
          </Reveal>
        )}
      </div>

      <DishSheet item={sheetItem} menu={items} onClose={() => setSheetItem(null)} />
    </section>
  )
}
