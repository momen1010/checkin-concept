import { useMemo, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Tabs from '@/design/components/Tabs.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import Button from '@/design/components/Button.jsx'
import Reveal from '@/design/components/Reveal.jsx'
import { categories, items } from '@/data/menu.js'

/** MenuBoard — tabbed, compact two-column menu. Different rhythm from the rail. */
export default function MenuBoard({ full = false }) {
  const [cat, setCat] = useState('all')
  const tabs = useMemo(() => [{ id: 'all', name: 'الكل' }, ...categories], [])
  const list = useMemo(
    () => items.filter((i) => cat === 'all' || i.cat === cat),
    [cat],
  )

  return (
    <section aria-labelledby="board" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="المنيو"
          title="اختار قرمشتك"
          lead="الأسعار استرشادية للعرض التجريبي — مش المنيو الرسمي للمطعم."
        />
        <Reveal delay={0.05}>
          <Tabs items={tabs} value={cat} onChange={setCat} className="mt-8" />
        </Reveal>
        <div
          role="tabpanel"
          id={`panel-${cat}`}
          aria-labelledby={`tab-${cat}`}
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          {list.map((item) => <MenuItemCard key={item.id} item={item} layout="row" />)}
        </div>
        {!full && (
          <Reveal className="mt-10 flex justify-center">
            <Button to="/menu" variant="outline" size="lg">شوف المنيو كامل</Button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
