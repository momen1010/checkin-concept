import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal, { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { gallery } from '@/data/menu.js'

/** Gallery — asymmetric editorial grid of the shoot. */
export default function Gallery() {
  return (
    <section aria-labelledby="gal" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="من المطبخ"
          title="صور بتفتح النفس"
          lead="تصوير أصلي للمشروع: ستايل إيديتوريال على خلفية كريمية موحدة."
        />
        <Stagger className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <StaggerItem key={g.img} className={g.span === 'wide' ? 'col-span-2' : ''}>
              <div className="group overflow-hidden rounded-lg border border-line shadow-sm">
                <img
                  src={g.img}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.04] ${g.span === 'wide' ? 'aspect-[2/1]' : 'aspect-[3/4]'}`}
                />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
