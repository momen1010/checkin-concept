import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal from '@/design/components/Reveal.jsx'

/**
 * FoodGallery — the photography band on the home page.
 * Editorial grid: one wide feature with a stacked pair beside it, then a row of
 * three. Every frame is lazy and carries its intrinsic size so nothing shifts.
 */

const feature = { img: '/images/menu/pizza-margherita.jpg', name: 'بيتزا مارجريتا', kicker: 'من الفرن' }
const pair = [
  { img: '/images/menu/shawarma.jpg', name: 'ساندوتش شاورما', kicker: 'الشاورما' },
  { img: '/images/menu/crepe-sweet.jpg', name: 'كريب نوتيلا', kicker: 'الكريب' },
]
const row = [
  { img: '/images/menu/fattayer.jpg', name: 'فطيرة لحمة مفرومة', kicker: 'فطائر المطاعم' },
  { img: '/images/menu/waffle.jpg', name: 'وافل', kicker: 'الحلو' },
  { img: '/images/menu/burger.jpg', name: 'برجر لحمة', kicker: 'السندوتشات' },
  { img: '/images/menu/pasta.jpg', name: 'مكرونة', kicker: 'المكرونة' },
]

function Frame({ shot, ratio, delay = 0, className = '' }) {
  return (
    <Reveal delay={delay} className={`group relative overflow-hidden rounded-lg border border-line bg-cream shadow-sm ${className}`}>
      <div className={`relative w-full ${ratio}`}>
        <img
          src={shot.img}
          alt={shot.name}
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent"
        />
        <figcaption className="absolute inset-x-0 bottom-0 p-3 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] sm:p-4">
          <span className="block text-[0.66rem] font-bold uppercase tracking-[0.08em] text-yellow-400 sm:text-b2">
            {shot.kicker}
          </span>
          <span className="mt-1 block font-display text-b1 font-extrabold leading-snug text-cream sm:text-h2">
            {shot.name}
          </span>
        </figcaption>
      </div>
    </Reveal>
  )
}

export default function FoodGallery() {
  return (
    <section aria-labelledby="gallery" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="الصور"
          title="شوف الأكل قبل ما تطلب"
          lead="أطباق من نفس نوع اللي في المنيو، من الفرن للطبق."
        />

        <div className="mt-10 grid grid-cols-12 gap-2.5 sm:gap-3">
          <div className="col-span-12 lg:col-span-7">
            <Frame shot={feature} ratio="aspect-[4/3] sm:aspect-[16/11]" />
          </div>
          <div className="col-span-12 grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2">
            {pair.map((s, i) => (
              <Frame
                key={s.img}
                shot={s}
                ratio="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="lg:h-full"
                delay={0.05 + i * 0.05}
              />
            ))}
          </div>
          {row.map((s, i) => (
            <div key={s.img} className="col-span-6 sm:col-span-3">
              <Frame shot={s} ratio="aspect-[4/3]" delay={0.1 + i * 0.05} />
            </div>
          ))}
        </div>

        <p className="mt-4 text-b2 text-ink-mute">الصور توضيحية لنوع الأطباق، مش صور أطباق المطعم نفسه.</p>
      </div>
    </section>
  )
}
