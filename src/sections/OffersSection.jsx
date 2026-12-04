import SectionHeading from '@/design/components/SectionHeading.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Reveal, { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { offers } from '@/data/menu.js'
import { useTray } from '@/features/tray/TrayContext.jsx'

/**
 * OffersSection — dark band mirroring the restaurant's offer structure:
 * "عروض القرمشة" (chicken deals ١-٥) and "عروض السيطرة" (sandwich deals ١-٧).
 * Naming mirrors their posted offers; visuals are our own generated imagery;
 * prices are illustrative.
 */
export default function OffersSection() {
  const { add } = useTray()

  const AddButton = ({ offer }) => (
    <button
      onClick={() => add({ id: offer.id, name: offer.name, price: offer.price, img: offer.img })}
      className="inline-flex h-10 items-center gap-1.5 rounded-pill bg-yellow-400 px-4 font-display text-b2 font-bold text-ink border-2 border-ink shadow-sticker transition-all duration-2 ease-std hover:-translate-y-0.5 active:translate-y-0"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
      أضف العرض
    </button>
  )

  const NumberBadge = ({ n }) => (
    <span className="num flex h-11 w-11 shrink-0 items-center justify-center rounded-pill bg-red-600 font-display text-h2 font-extrabold text-white border-2 border-cream/20 shadow-md">
      {n}
    </span>
  )

  return (
    <section aria-labelledby="offers" className="grain relative overflow-hidden bg-ink py-section text-cream">
      <div aria-hidden className="absolute -start-24 -top-24 h-80 w-80 rounded-full bg-red-900/50" />
      <div aria-hidden className="absolute -bottom-32 -end-24 h-96 w-96 rounded-full bg-red-700/30" />
      <div className="shell relative">
        <SectionHeading
          tone="dark"
          eyebrow="العروض"
          title="عروض على طريقة المطعم"
          lead="نفس تسمية وتقسيم عروض تشك-إن المنشورة — المحتوى والأسعار استرشادية للعرض التجريبي."
        />

        {/* عروض القرمشة */}
        <div className="mt-12">
          <Reveal className="flex items-center gap-3">
            <span className="h-px flex-1 bg-cream/15" aria-hidden />
            <h3 className="font-display text-d3 font-extrabold text-yellow-400">عروض القرمشة</h3>
            <span className="h-px flex-1 bg-cream/15" aria-hidden />
          </Reveal>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offers.crunch.map((o) => (
              <StaggerItem key={o.id} className={o.n === '٤' ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-cream/15 bg-red-900/40 shadow-md transition-all duration-2 ease-std hover:-translate-y-1 hover:border-yellow-400/60">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={o.img} alt={o.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" aria-hidden />
                    <div className="absolute start-3 bottom-3 flex items-center gap-2.5">
                      <NumberBadge n={o.n} />
                      <h4 className="font-display text-h2 font-extrabold text-cream">{o.name}</h4>
                    </div>
                    {o.spicy && (
                      <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-pill bg-red-600 px-2.5 py-1 text-cap font-bold text-white">
                        <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden><path d="M12 2c1 4-4 5-4 10a4 4 0 0 0 8 0c0-2-1-3-1-3s-.5 2-1.5 2c-1 0-1.5-1-1.5-2C12 6 13.5 4 12 2z"/></svg>
                        حار
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex-1 text-b1 text-cream/75">{o.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <PriceTag value={o.price} size="lg" className="text-yellow-400" />
                      <AddButton offer={o} />
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* عروض السيطرة */}
        <div className="mt-14">
          <Reveal className="flex items-center gap-3">
            <span className="h-px flex-1 bg-cream/15" aria-hidden />
            <h3 className="font-display text-d3 font-extrabold text-yellow-400">عروض السيطرة</h3>
            <span className="h-px flex-1 bg-cream/15" aria-hidden />
          </Reveal>
          <Reveal className="mt-8">
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
              {offers.saytara.map((o) => (
                <article key={o.id} className="group flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-cream/15 bg-cream/5 shadow-md transition-all duration-2 ease-std hover:-translate-y-1 hover:border-yellow-400/60">
                  <div className="relative aspect-square overflow-hidden">
                    <img src={o.img} alt={o.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" aria-hidden />
                    <div className="absolute start-3 bottom-3 flex items-center gap-2.5">
                      <NumberBadge n={o.n} />
                      <h4 className="font-display text-h3 font-extrabold text-cream">{o.name}</h4>
                    </div>
                    {o.spicy && (
                      <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-pill bg-red-600 px-2.5 py-1 text-cap font-bold text-white">
                        <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden><path d="M12 2c1 4-4 5-4 10a4 4 0 0 0 8 0c0-2-1-3-1-3s-.5 2-1.5 2c-1 0-1.5-1-1.5-2C12 6 13.5 4 12 2z"/></svg>
                        حار
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex-1 text-b2 text-cream/75">{o.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <PriceTag value={o.price} className="text-yellow-400" />
                      <AddButton offer={o} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
