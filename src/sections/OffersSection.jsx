import SectionHeading from '@/design/components/SectionHeading.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Reveal, { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { useOffers } from '@/lib/OffersContext.jsx'
import { offerImage, offerItems, offerPriceOf, offerTitle, oldPriceOf } from '@/lib/offers.js'
import { tagsFor } from '@/lib/upsell.js'
import { useTray } from '@/features/tray/TrayContext.jsx'

/**
 * OffersSection — live offers created from /admin.
 * Hidden entirely when the restaurant has no live offer, so the home page
 * never shows an empty band.
 */
export default function OffersSection() {
  const { add } = useTray()
  const { offers } = useOffers()

  if (!offers.length) return null

  return (
    <section aria-labelledby="offers" className="grain relative overflow-hidden bg-ink py-section text-cream">
      <div aria-hidden className="absolute -start-24 -top-24 h-80 w-80 rounded-full bg-red-900/50" />
      <div aria-hidden className="absolute -bottom-32 -end-24 h-96 w-96 rounded-full bg-red-700/30" />
      <div className="shell relative">
        <SectionHeading
          tone="dark"
          eyebrow="العروض"
          title="عروض شغالة دلوقتي"
          lead="عروض المطعم الرسمية — اختار عرضك وأضفه للطلب بنفس سعره."
        />

        <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => {
            const price = offerPriceOf(o)
            const old = oldPriceOf(o)
            const items = offerItems(o)
            return (
              <StaggerItem key={o.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-cream/15 bg-red-900/40 shadow-md transition-all duration-2 ease-std hover:-translate-y-1 hover:border-yellow-400/60">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={offerImage(o)} alt={offerTitle(o)} loading="lazy" className="h-full w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" aria-hidden />
                    {o.badge && (
                      <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-pill bg-yellow-400 px-2.5 py-1 text-cap font-extrabold text-ink shadow-sm">
                        {o.badge}
                      </span>
                    )}
                    <h3 className="absolute start-4 bottom-3 end-4 font-display text-h2 font-extrabold text-cream">
                      {offerTitle(o)}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    {o.desc && <p className="text-b1 text-cream/75">{o.desc}</p>}
                    {items.length > 0 && (
                      <ul className="mt-2 space-y-0.5 text-b2 text-cream/60">
                        {items.map((l) => (
                          <li key={l.id}>• {l.name} ×{l.qty}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-4 flex items-end justify-between gap-2">
                      <div className="flex flex-col">
                        {old > price && (
                          <span className="num text-b2 text-cream/45 line-through">{old} ج.م</span>
                        )}
                        <PriceTag value={price} size="lg" className="text-yellow-400" />
                      </div>
                      <button
                        onClick={() => add({
                          id: o.id,
                          name: offerTitle(o),
                          price,
                          img: offerImage(o),
                          offerId: o.id,
                          oldPrice: old > price ? old : undefined,
                          // what the meal already covers, so the tray stops suggesting it
                          includes: items.length
                            ? [...new Set(items.flatMap((l) => tagsFor({ id: l.id, name: l.name })))]
                            : tagsFor({ name: offerTitle(o), desc: o.desc }),
                        })}
                        className="inline-flex h-10 items-center gap-1.5 rounded-pill bg-yellow-400 px-4 font-display text-b2 font-bold text-ink border-2 border-ink shadow-sticker transition-all duration-2 ease-std hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
                        أضف العرض
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
        <Reveal className="mt-8 text-center text-b2 text-cream/50">
          العرض بيتطبق بسعر العرض لحد ما يخلص أو لحد التاريخ المحدد.
        </Reveal>
      </div>
    </section>
  )
}
