import { useState } from 'react'
import ItemImage from './ItemImage.jsx'
import PriceTag, { egp } from './PriceTag.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { useOffers } from '@/lib/OffersContext.jsx'
import { salePriceFor } from '@/lib/offers.js'

/**
 * MenuItemCard — image-first product card.
 * layout: row (the menu list) | card (grid)
 *
 * One hierarchy on every card: the name, the price right beside it, the photo.
 * The whole card opens the dish sheet; the small + is a shortcut that adds the
 * default size straight away. Sizes show as a compact segmented control so the
 * three prices read without opening anything.
 */
export default function MenuItemCard({ item, layout = 'card', onOpen, query = '' }) {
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

  const openSheet = () => onOpen?.(item)

  // the search term is marked inside the name so a result reads at a glance
  const Name = () => {
    const q = (query || '').trim()
    const i = q ? item.name.indexOf(q) : -1
    if (i < 0) return item.name
    return (
      <>
        {item.name.slice(0, i)}
        <mark className="rounded bg-yellow-400/80 px-0.5 text-ink">{item.name.slice(i, i + q.length)}</mark>
        {item.name.slice(i + q.length)}
      </>
    )
  }

  const Sizes = item.sizes ? (
    <div className="relative z-10 inline-flex rounded-pill border border-line bg-cream p-0.5" role="group" aria-label={`حجم ${item.name}`}>
      {item.sizes.map((sz, i) => (
        <button
          key={sz.label}
          type="button"
          onClick={(e) => { e.stopPropagation(); setSizeIdx(i) }}
          aria-pressed={i === sizeIdx}
          aria-label={`${sz.label} — ${egp(sz.price)} ج.م`}
          className={`num rounded-pill px-2.5 py-1 font-display text-cap font-bold transition-colors duration-2 ${i === sizeIdx ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'}`}
        >
          {egp(sz.price)}
        </button>
      ))}
    </div>
  ) : null

  const AddButton = ({ className = '' }) => (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); add(eff) }}
      disabled={soldOut}
      aria-label={soldOut ? `${item.name} خلصان` : `أضف ${item.name} للطلب`}
      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-pill text-white shadow-sm transition-all duration-2 ease-std ${soldOut ? 'cursor-not-allowed bg-ink-mute/40' : 'bg-red-600 hover:-translate-y-0.5 hover:bg-red-500 active:translate-y-0 active:scale-95'} ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
    </button>
  )

  if (layout === 'row') {
    return (
      <article className="group relative flex min-h-[7rem] items-center gap-3 rounded-lg border border-line bg-paper p-3 transition-all duration-2 ease-std hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-md focus-within:border-ink/50 active:translate-y-0 sm:gap-4">
        <button
          type="button"
          onClick={openSheet}
          aria-label={`${item.name} — ${egp(price)} ج.م. افتح التفاصيل`}
          className="absolute inset-0 z-0 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        />
        <ItemImage src={photoFor(item)} name={item.name} className="h-20 w-20 shrink-0 rounded-md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 font-display text-h3 font-bold leading-snug"><Name /></h3>
            <div className="flex shrink-0 flex-col items-end leading-tight">
              {sale && <span className="num text-cap text-ink-mute line-through">{egp(listPrice)}</span>}
              <PriceTag value={price} size="md" className={sale ? 'text-red-600' : ''} />
            </div>
          </div>
          {item.desc && <p className="mt-0.5 truncate text-b2 text-ink-mute">{item.desc}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {soldOut && <span className="rounded-pill bg-ink/10 px-2 py-0.5 text-[0.68rem] font-semibold text-ink-soft">خلصان</span>}
            {!soldOut && sale && <span className="rounded-pill bg-red-600 px-2 py-0.5 text-[0.68rem] font-bold text-white">عرض</span>}
            {Sizes}
            {item.badge && !sale && !soldOut && (
              <span className="rounded-pill border border-line px-2 py-0.5 text-[0.68rem] font-semibold text-ink-mute">{item.badge}</span>
            )}
          </div>
        </div>
        <AddButton />
      </article>
    )
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-sm transition-all duration-2 ease-std hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg focus-within:border-ink/50 active:translate-y-0">
      <button
        type="button"
        onClick={openSheet}
        aria-label={`${item.name} — ${egp(price)} ج.م. افتح التفاصيل`}
        className="absolute inset-0 z-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      />
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <ItemImage
          src={photoFor(item)}
          name={item.name}
          className="h-full w-full transition-transform duration-3 ease-out group-hover:scale-[1.04]"
        />
        {soldOut ? (
          <span className="absolute start-3 top-3 rounded-pill bg-ink px-2.5 py-1 text-cap font-bold text-cream">خلصان</span>
        ) : sale ? (
          <span className="absolute start-3 top-3 rounded-pill bg-red-600 px-2.5 py-1 text-cap font-bold text-white">عرض</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 font-display text-h3 font-bold leading-snug"><Name /></h3>
          <div className="flex shrink-0 flex-col items-end leading-tight">
            {sale && <span className="num text-cap text-ink-mute line-through">{egp(listPrice)}</span>}
            <PriceTag value={price} className={sale ? 'text-red-600' : ''} />
          </div>
        </div>
        {item.desc && <p className="mt-1 line-clamp-2 flex-1 text-b2 text-ink-soft">{item.desc}</p>}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {Sizes}
            {item.badge && !sale && !soldOut && (
              <span className="rounded-pill border border-line px-2 py-0.5 text-[0.68rem] font-semibold text-ink-mute">{item.badge}</span>
            )}
          </div>
          <AddButton />
        </div>
      </div>
    </article>
  )
}
