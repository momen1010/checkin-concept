import { categories, items } from '@/data/menu.js'
import { photoFor } from '@/data/foodPhotos.js'
import { site } from '@/config/site.js'
import { num } from '@/lib/format.js'
import Reveal from '@/design/components/Reveal.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'

const HERO_ITEM = items.find((i) => i.id === 'ftm-elshary') || items[0]

/**
 * Story — who the restaurant is, in facts the menu can back up.
 * No history, no years, no claims: the count of dishes, the sections, the
 * address, the phone and the delivery fee are the whole story.
 */
export default function Story() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-canvas-deep py-section">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow">عن الشريعي</p>
          <h2 id="about-title" className="mt-3 text-d2 font-bold text-ink">
            منيو كامل على النت، وسعره زي ما هو على المنيو
          </h2>
          <p className="mt-4 max-w-prose text-b1 text-ink-dim">
            الشريعي — {site.tagline}. فطائر وبيتزا وشاورما وكريب وحواوشي ووافل وحلو،
            {' '}{num(items.length)} صنف على {num(categories.length)} قسم، كلهم على الموقع بالسعر المكتوب على المنيو.
          </p>
          <p className="mt-3 max-w-prose text-b1 text-ink-dim">
            تطلب من الموقع وتستلم في {site.address}، أو تطلب توصيل بـ
            {' '}<PriceTag value={site.deliveryFee} size="sm" tone="ink" className="align-middle" /> على العنوان اللي تكتبه.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { k: 'صنف', v: num(items.length) },
              { k: 'قسم', v: num(categories.length) },
              { k: 'التوصيل', v: `${num(site.deliveryFee)} ج.م` },
            ].map((s) => (
              <div key={s.k} className="rounded-lg border border-line bg-surface p-3">
                <dd className="num font-display text-h1 font-bold text-accent">{s.v}</dd>
                <dt className="mt-0.5 text-cap text-ink-mute">{s.k}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.08}>
          <div className="relative overflow-hidden rounded-xl border border-line">
            <img
              src={photoFor(HERO_ITEM)}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div aria-hidden className="scrim-bottom absolute inset-0" />
            <div className="absolute bottom-5 end-5 text-end">
              <span className="block font-display text-d2 font-bold leading-tight text-accent">راعي</span>
              <span className="block font-display text-d2 font-bold leading-tight text-accent">اللمة</span>
              <span className="block font-display text-d2 font-bold leading-tight text-ink">الخلوة</span>
            </div>
            <span className="absolute bottom-3 start-3 rounded-pill bg-canvas/80 px-3 py-1 text-cap font-semibold text-ink-dim backdrop-blur">
              صورة توضيحية
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
