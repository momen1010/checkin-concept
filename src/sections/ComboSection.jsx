import SectionHeading from '@/design/components/SectionHeading.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import Reveal from '@/design/components/Reveal.jsx'
import { combos } from '@/data/menu.js'

/** ComboSection — deep-red band with the bundle deals. */
export default function ComboSection() {
  return (
    <section aria-labelledby="combos" className="grain relative overflow-hidden bg-red-700 py-section text-cream">
      <div aria-hidden className="absolute -start-24 -top-24 h-80 w-80 rounded-full bg-red-600/60" />
      <div aria-hidden className="absolute -bottom-32 -end-24 h-96 w-96 rounded-full bg-red-900/50" />
      <div className="shell relative">
        <SectionHeading
          tone="dark"
          eyebrow="العروض"
          title="كومبوهات تكفي العيلة كلها"
          lead="تجميعات جاهزة بسعر أقل من مجموع الأصناف. الوفورات محسوبة على الأسعار الاسترشادية."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {combos.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-cream/20 bg-red-900/40 shadow-md transition-all duration-2 ease-std hover:-translate-y-1 hover:border-yellow-400/60 sm:flex-row">
                <div className="relative sm:w-2/5">
                  <img src={c.img} alt={c.name} loading="lazy" className="h-52 w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.03] sm:h-full" />
                  <span className="sticker absolute start-3 top-3 rotate-[-2deg]">{c.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-h1 font-extrabold">{c.name}</h3>
                  <p className="mt-2 flex-1 text-b-1 text-cream/75">{c.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <PriceTag value={c.price} size="lg" className="text-yellow-400" />
                    <Button to="/menu" variant="yellow" size="sm">اطلب الكومبو</Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
