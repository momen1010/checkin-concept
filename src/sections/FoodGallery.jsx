import { Link } from 'react-router-dom'
import { categories } from '@/data/menu.js'
import { useMenu } from '@/lib/useMenu.js'
import { photoFor } from '@/data/foodPhotos.js'
import { num } from '@/lib/format.js'
import { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'

/**
 * FoodGallery — the way into the menu by section.
 * A chip row for a fast jump (it mirrors the sticky chips on the menu page),
 * then a card per section with the section's own photo, its count and the
 * cheapest thing in it.
 */
export default function FoodGallery() {
  const { items } = useMenu()

  const sections = categories
    .map((c) => {
      const own = items.filter((i) => i.cat === c.id)
      const cheapest = own.length
        ? Math.min(...own.map((i) => (i.sizes?.length ? Math.min(...i.sizes.map((s) => s.price)) : i.price)))
        : 0
      return { ...c, count: own.length, image: photoFor(own[0] || {}), cheapest }
    })
    .filter((s) => s.count > 0)

  if (!sections.length) return null

  return (
    <section aria-labelledby="sections-title" className="pt-6">
      <div className="container-page">
        <h2 id="sections-title" className="sr-only">أقسام المنيو</h2>

        {/* fast jump */}
        <nav aria-label="أقسام المنيو">
          <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {sections.map((c) => (
              <li key={c.id} className="shrink-0">
                <Link
                  to={`/menu#${c.id}`}
                  className="flex min-h-[44px] items-center gap-2 rounded-pill border border-line bg-surface px-4 text-b2 font-bold text-ink-dim transition-colors duration-2 hover:border-accent hover:text-ink"
                >
                  {c.name}
                  <span className="num text-cap text-ink-mute">{num(c.count)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* section cards */}
        <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {sections.map((c) => (
            <StaggerItem key={c.id}>
              <Link
                to={`/menu#${c.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-3 hover:border-accent/70"
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-surface-soft">
                  {c.image ? (
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.05]"
                    />
                  ) : null}
                </span>
                <span className="flex flex-1 flex-col p-3">
                  <span className="font-display text-h3 font-bold text-ink">{c.name}</span>
                  <span className="mt-0.5 text-cap text-ink-mute">
                    <span className="num">{num(c.count)}</span> صنف
                    {c.cheapest ? <> · يبدأ من <span className="num">{num(c.cheapest)}</span> ج.م</> : null}
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
