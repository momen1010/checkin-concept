import { useMemo, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Tabs from '@/design/components/Tabs.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import SearchField from '@/design/components/SearchField.jsx'
import Button from '@/design/components/Button.jsx'
import Reveal from '@/design/components/Reveal.jsx'
import { categories } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'

/**
 * MenuBoard — searchable, tabbed menu grid.
 * `full` (menu page): adds instant search, spicy filter, result count, empty state.
 */
export default function MenuBoard({ full = false }) {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [spicyOnly, setSpicyOnly] = useState(false)
  const tabs = useMemo(() => [{ id: 'all', name: 'الكل' }, ...categories], [])
  const { items } = useMenu()

  const list = useMemo(() => {
    const needle = q.trim()
    return items.filter((i) => {
      if (cat !== 'all' && i.cat !== cat) return false
      if (spicyOnly && !i.spicy) return false
      if (needle && !(`${i.name} ${i.desc}`.includes(needle))) return false
      return true
    })
  }, [items, cat, q, spicyOnly])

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
          <p className="mt-4 text-b2 text-ink-mute" role="status">
            <span className="num font-semibold text-ink">{list.length}</span> صنف
          </p>
        )}

        <div
          role="tabpanel"
          id={`panel-${cat}`}
          aria-labelledby={`tab-${cat}`}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {(full ? list : list.slice(0, 8)).map((item) => <MenuItemCard key={item.id} item={item} layout="row" />)}
        </div>

        {full && list.length === 0 && (
          <div className="mt-6 rounded-lg border border-dashed border-line bg-paper p-10 text-center">
            <p className="font-display text-h2 font-extrabold">مفيش نتايج</p>
            <p className="mt-2 text-b1 text-ink-soft">جرّب كلمة تانية، أو شيل فلتر الحار.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => { setQ(''); setSpicyOnly(false); setCat('all') }}
            >
              امسح الفلاتر
            </Button>
          </div>
        )}

        {!full && (
          <Reveal className="mt-10 flex justify-center">
            <Button to="/menu" variant="outline" size="lg">شوف المنيو كامل ({items.length} صنف)</Button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
