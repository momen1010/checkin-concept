import { useMemo, useState } from 'react'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Button from '@/design/components/Button.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import DishSheet from '@/design/components/DishSheet.jsx'
import { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { categories, items } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'

/**
 * SignatureRail — the short list the restaurant would start you on.
 * House dishes first (the menu marks them), then one from each section, so a
 * first-time visitor sees the range without scrolling 187 items.
 */
export default function SignatureRail() {
  const { items: menu } = useMenu()
  const [sheet, setSheet] = useState(null)

  const picks = useMemo(() => {
    const signature = menu.filter((i) => i.signature)
    const oneEach = categories
      .map((c) => menu.find((i) => i.cat === c.id && !i.signature))
      .filter(Boolean)
    return [...signature, ...oneEach].slice(0, 8)
  }, [menu])

  if (!picks.length) return null

  return (
    <section aria-labelledby="picks-title" className="container-page py-section">
      <SectionHeading
        id="picks-title"
        eyebrow="من هنا تبدأ"
        title="أطباق نقترحها عليك"
        lead="لو دي أول مرة تطلب من الشريعي، دي أطباق من كل قسم في المنيو."
        action={<Button to="/menu" variant="outline" size="sm" className="shrink-0">كل المنيو</Button>}
      />

      <Stagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {picks.map((p, i) => (
          <StaggerItem key={p.id}>
            <MenuItemCard item={p} layout="card" onOpen={setSheet} priority={i < 4} />
          </StaggerItem>
        ))}
      </Stagger>

      <DishSheet item={sheet} menu={menu} onClose={() => setSheet(null)} />
    </section>
  )
}
