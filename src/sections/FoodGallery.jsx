import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal from '@/design/components/Reveal.jsx'

/**
 * FoodGallery — the photography band on the home page.
 * Asymmetric editorial grid: one tall feature, a wide pair, then a row of three.
 * Every frame is lazy and carries its intrinsic size so nothing shifts.
 */

const shots = [
  {
    img: '/images/menu/pizza-margherita.jpg',
    name: 'بيتزا مارجريتا',
    kicker: 'من الفرن',
    area: 'feature',
  },
  { img: '/images/menu/shawarma.jpg', name: 'ساندوتش شاورما', kicker: 'الشاورما', area: 'a' },
  { img: '/images/menu/crepe-sweet.jpg', name: 'كريب نوتيلا', kicker: 'الكريب', area: 'b' },
  { img: '/images/menu/fattayer.jpg', name: 'فطيرة لحمة مفرومة', kicker: 'فطائر المطاعم', area: 'c' },
  { img: '/images/menu/waffle.jpg', name: 'وافل', kicker: 'الحلو', area: 'd' },
  { img: '/images/menu/fried-chicken.jpg', name: 'ميل بوكس', kicker: 'الوجبات', area: 'e' },
]

const areaClass = {
  feature: 'col-span-12 sm:col-span-7 sm:row-span-2 aspect-[4/5]',
  a: 'col-span-6 sm:col-span-5 aspect-[4/3]',
  b: 'col-span-6 sm:col-span-5 aspect-[4/3]',
  c: 'col-span-12 sm:col-span-4 aspect-[16/11]',
  d: 'col-span-6 sm:col-span-4 aspect-[16/11]',
  e: 'col-span-6 sm:col-span-4 aspect-[16/11]',
}

function Frame({ shot, index }) {
  return (
    <Reveal
      delay={0.04 * index}
      className={`group relative overflow-hidden rounded-lg border border-line bg-cream shadow-sm ${areaClass[shot.area]}`}
    >
      <img
        src={shot.img}
        alt={shot.name}
        width={800}
        height={1000}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent opacity-90"
      />
      <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <span className="block text-[0.68rem] font-bold uppercase tracking-wide text-yellow-400 sm:text-b2">
          {shot.kicker}
        </span>
        <span className="mt-0.5 block font-display text-b1 font-extrabold leading-tight text-cream sm:text-h2">
          {shot.name}
        </span>
      </figcaption>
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
          {shots.map((s, i) => (
            <Frame key={s.img} shot={s} index={i} />
          ))}
        </div>
        <p className="mt-4 text-b2 text-ink-mute">الصور توضيحية لنوع الأطباق، مش صور أطباق المطعم نفسه.</p>
      </div>
    </section>
  )
}
