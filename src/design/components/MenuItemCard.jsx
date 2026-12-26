import { useState } from 'react'
import Badge from './Badge.jsx'
import ItemImage from './ItemImage.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import PriceTag from './PriceTag.jsx'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { useOffers } from '@/lib/OffersContext.jsx'
import { salePriceFor } from '@/lib/offers.js'

/**
 * MenuItemCard — image-first product card.
 * layout: card (grid) | row (compact list)
 * A live discount offer on the item shows the offer tag and the old price struck through.
 */
export default function MenuItemCard({ item, layout = 'card' }) {
  const { add } = useTray()
  const { offers } = useOffers()
  const [sizeIdx, setSizeIdx] = useState(0)
  const size = item.sizes?.[sizeIdx]
  const listPrice = size ? size.price : item.price
  const soldOut = item.available === false
  const sale = item.sizes || soldOut ? null : salePriceFor(item, offers)
  const price = sale ? sale.price : listPrice
  // tray entry carries the chosen size in its id/name so sizes stay separate lines
  const eff = sale
    ? { ...item, price: sale.price, offerId: sale.offer.id, oldPrice: listPrice }
    : size
      ? { ...item, id: `${item.id}--${size.label}`, name: `${item.name} (${size.label})`, price }
      : item

  const OldPrice = ({ className = '' }) => (
    <span className={`num text-b2 text-ink-mute line-through ${className}`}>{listPrice} ج.م</span>
  )

  if (layout === 'row') {
    return (
      <div className="group flex min-w-0 items-center gap-3 rounded-lg border border-line bg-paper p-3 transition-all duration-2 ease-std hover:-translate-y-0.5 hover:shadow-md sm:gap-4">
        <ItemImage src={photoFor(item)} name={item.name} className="h-16 w-16 shrink-0 rounded-md sm:h-20 sm:w-20" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-h3 font-bold">{item.name}</h3>
          {/* the badge rides the second line so a long dish name keeps the full width */}
          <div className="mt-0.5 flex min-w-0 items-center gap-2">
            {soldOut && <Badge tone="soft" className="shrink-0 whitespace-nowrap">خلصان</Badge>}
            {!soldOut && sale && <Badge tone="red" className="shrink-0 whitespace-nowrap">عرض</Badge>}
            {!soldOut && !sale && item.badge && <Badge tone="yellow" className="shrink-0 whitespace-nowrap">{item.badge}</Badge>}
            <p className="min-w-0 truncate text-b2 text-ink-mute">{item.desc}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          {sale && <OldPrice />}
          <PriceTag value={price} size="sm" className={sale ? 'text-red-600' : 'text-ink'} />
        </div>
        <button
          onClick={() => add(eff)}
          disabled={soldOut}
          aria-label={soldOut ? `${item.name} خلصان` : `أضف ${item.name} للطلب`}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-pill text-white shadow-sm transition-all duration-2 ease-std ${soldOut ? 'cursor-not-allowed bg-ink-mute/40' : 'bg-red-600 hover:-translate-y-0.5 hover:bg-red-500 active:translate-y-0 active:scale-95'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    )
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-sm transition-all duration-2 ease-std hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <ItemImage
          src={photoFor(item)}
          name={item.name}
          className="h-full w-full transition-transform duration-3 ease-out group-hover:scale-[1.04]"
        />
        {soldOut ? (
          <span className="sticker absolute start-3 top-3 bg-ink text-cream">خلصان</span>
        ) : sale ? (
          <span className="sticker absolute start-3 top-3 bg-red-600 text-white">عرض</span>
        ) : item.badge ? (
          <span className="sticker absolute start-3 top-3">{item.badge}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-h3 font-bold">{item.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-b2 text-ink-soft">{item.desc}</p>
        {item.sizes && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="الحجم">
            {item.sizes.map((sz, i) => (
              <button
                key={sz.label}
                role="radio"
                aria-checked={i === sizeIdx}
                onClick={() => setSizeIdx(i)}
                className={`rounded-pill border px-3 py-1 text-cap font-bold transition-colors duration-2 ${i === sizeIdx ? 'border-red-600 bg-red-600 text-white' : 'border-line bg-paper text-ink-soft hover:border-ink'}`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {sale && <OldPrice />}
            <PriceTag value={price} className={sale ? 'text-red-600' : ''} />
          </div>
          <button
            onClick={() => add(eff)}
            disabled={soldOut}
            className={`inline-flex h-11 items-center gap-1.5 rounded-pill px-4 font-display text-b2 font-bold text-white shadow-sm transition-all duration-2 ease-std ${soldOut ? 'cursor-not-allowed bg-ink-mute/40' : 'bg-red-600 hover:-translate-y-0.5 hover:bg-red-500 active:translate-y-0'}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
            أضف
          </button>
        </div>
      </div>
    </article>
  )
}
