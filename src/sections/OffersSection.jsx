import SectionHeading from '@/design/components/SectionHeading.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Button from '@/design/components/Button.jsx'
import { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { useOffers } from '@/lib/OffersContext.jsx'
import { offerImage, offerItems, offerPriceOf, offerTitle, oldPriceOf } from '@/lib/offers.js'
import { tagsFor } from '@/lib/upsell.js'
import { useTray } from '@/features/tray/TrayContext.jsx'

/**
 * OffersSection — the offers the restaurant switched on from /admin.
 * Hidden entirely when nothing is live, so the page never shows an empty band.
 */
export default function OffersSection() {
  const { add } = useTray()
  const { offers } = useOffers()

  if (!offers.length) return null

  return (
    <section aria-labelledby="offers-title" className="container-page py-section">
      <SectionHeading
        id="offers-title"
        eyebrow="العروض"
        title="عروض شغالة دلوقتي"
        lead="عروض المطعم الرسمية — اختار عرضك وأضفه للطلب بنفس سعره."
        action={<Button to="/menu" variant="ghost" size="sm" className="shrink-0">كل المنيو</Button>}
      />

      <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => {
          const price = offerPriceOf(o)
          const old = oldPriceOf(o)
          const items = offerItems(o)
          return (
            <StaggerItem key={o.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-3 hover:border-accent/70">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={offerImage(o)}
                    alt={offerTitle(o)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-3 ease-out group-hover:scale-[1.06]"
                  />
                  <div aria-hidden className="scrim-bottom absolute inset-0" />
                  {o.badge && (
                    <span className="absolute start-3 top-3 rounded-pill bg-accent px-2.5 py-1 text-cap font-bold text-on-accent">
                      {o.badge}
                    </span>
                  )}
                  <h3 className="absolute inset-x-4 bottom-3 font-display text-h2 font-bold text-ink">{offerTitle(o)}</h3>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  {o.desc && <p className="text-b2 text-ink-dim">{o.desc}</p>}
                  {items.length > 0 && (
                    <ul className="mt-2 space-y-0.5 text-b2 text-ink-mute">
                      {items.map((l) => <li key={l.id}>• {l.name} ×{l.qty}</li>)}
                    </ul>
                  )}
                  <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                    <span className="flex flex-col">
                      {old > price && <span className="num text-cap text-ink-faint line-through">{old} ج.م</span>}
                      <PriceTag value={price} size="lg" />
                    </span>
                    <Button
                      size="sm"
                      onClick={() => add({
                        id: o.id,
                        name: offerTitle(o),
                        price,
                        img: offerImage(o),
                        offerId: o.id,
                        oldPrice: old > price ? old : undefined,
                        includes: items.length
                          ? [...new Set(items.flatMap((l) => tagsFor({ id: l.id, name: l.name })))]
                          : tagsFor({ name: offerTitle(o), desc: o.desc }),
                      })}
                    >
                      أضف العرض
                    </Button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}
