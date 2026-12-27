import ItemImage from './ItemImage.jsx'
import PriceTag, { egp } from './PriceTag.jsx'
import { photoFor } from '@/data/foodPhotos.js'
import { useTray } from '@/features/tray/TrayContext.jsx'
import { useOffers } from '@/lib/OffersContext.jsx'
import { salePriceFor } from '@/lib/offers.js'

const Plus = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

/**
 * MenuItemCard — one component, two layouts.
 *  layout="row"  : the phone menu. An 88px photo, the name, one line, the price.
 *                  187 items at a full-bleed photo each is an endless scroll.
 *  layout="card" : the desktop grid. 4:3 photo, name, two lines, price + add.
 *
 * A dish with sizes or offers opens the dish sheet: the choice is the point,
 * so the button says "اختار" and the sheet does the rest. A plain dish is one
 * tap into the tray. The whole tile is a second, larger target for the sheet,
 * as an overlay button so the card keeps real headings inside it.
 */
export default function MenuItemCard({ item, layout = 'card', onOpen, query = '', priority = false }) {
  const { add } = useTray()
  const { offers } = useOffers()
  const soldOut = item.available === false
  const sale = item.sizes || soldOut ? null : salePriceFor(item, offers)
  const listPrice = item.price
  const price = sale ? sale.price : listPrice
  const cheapest = item.sizes?.length ? Math.min(...item.sizes.map((s) => s.price)) : null
  const needsChoice = Boolean(item.sizes?.length)
  const from = cheapest !== null && cheapest !== price

  const eff = sale
    ? { ...item, price: sale.price, offerId: sale.offer.id, oldPrice: listPrice }
    : item

  const act = () => (needsChoice ? onOpen?.(item) : add(eff))
  const openSheet = () => onOpen?.(item)

  // the search term is marked inside the name so a result reads at a glance
  const Name = () => {
    const q = (query || '').trim()
    const i = q ? item.name.indexOf(q) : -1
    if (i < 0) return item.name
    return (
      <>
        {item.name.slice(0, i)}
        <mark className="rounded bg-accent px-0.5 text-on-accent">{item.name.slice(i, i + q.length)}</mark>
        {item.name.slice(i + q.length)}
      </>
    )
  }

  const Sticker = () => {
    if (soldOut) return <span className="rounded-pill bg-ink px-2.5 py-1 text-cap font-bold text-on-accent">خلصان</span>
    if (sale) return <span className="rounded-pill bg-accent px-2.5 py-1 text-cap font-bold text-on-accent">عرض</span>
    if (item.signature) return <span className="rounded-pill bg-brand px-2.5 py-1 text-cap font-bold text-ink">طبق الشريعي</span>
    return null
  }

  const AddButton = ({ className = '' }) => (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); act() }}
      disabled={soldOut}
      aria-label={soldOut ? `${item.name} خلصان` : needsChoice ? `اختار حجم ${item.name}` : `أضف ${item.name} للطلب`}
      className={`relative z-10 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-pill px-4 font-display text-b2 font-bold transition-all duration-2 ease-std ${
        soldOut
          ? 'cursor-not-allowed bg-surface-soft text-ink-faint'
          : 'bg-accent text-on-accent hover:bg-accent-hot hover:-translate-y-0.5 active:translate-y-0 active:scale-95'
      } ${className}`}
    >
      {needsChoice ? <span>اختار</span> : <><Plus size={16} /><span>أضف</span></>}
    </button>
  )

  if (layout === 'row') {
    return (
      <article
        className={`group relative flex items-center gap-3 rounded-lg border border-line bg-surface p-2.5 transition-colors duration-2 ${
          soldOut ? 'opacity-60' : 'hover:border-accent/60'
        }`}
      >
        <button
          type="button"
          onClick={openSheet}
          aria-label={`${item.name} — ${egp(price)} جنيه. تفاصيل الصنف`}
          className="absolute inset-0 z-0 rounded-lg"
        />
        <ItemImage
          src={photoFor(item)}
          name=""
          ratio="aspect-square"
          priority={priority}
          className="h-[88px] w-[88px] shrink-0 rounded-md"
        />
        <div className="pointer-events-none min-w-0 flex-1">
          <h3 className="truncate font-display text-h3 font-bold leading-snug text-ink">
            <Name />
          </h3>
          {item.desc && <p className="mt-0.5 line-clamp-1 text-b2 leading-snug text-ink-mute">{item.desc}</p>}
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
            {from && <span className="text-cap text-ink-mute">من</span>}
            {sale && <span className="num text-cap text-ink-faint line-through">{egp(listPrice)}</span>}
            <PriceTag value={price} size="md" tone={soldOut ? 'muted' : 'accent'} />
            <Sticker />
          </div>
        </div>
        <span className="pointer-events-auto shrink-0"><AddButton /></span>
      </article>
    )
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-all duration-3 ease-std ${
        soldOut ? 'opacity-60' : 'hover:-translate-y-1 hover:border-accent/60 hover:shadow-2'
      }`}
    >
      <button
        type="button"
        onClick={openSheet}
        aria-label={`${item.name} — ${egp(price)} جنيه. تفاصيل الصنف`}
        className="absolute inset-0 z-0"
      />
      <div className="relative">
        <ItemImage
          src={photoFor(item)}
          name=""
          priority={priority}
          ratio="aspect-[4/3]"
          imgClassName="transition-transform duration-3 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute start-3 top-3"><Sticker /></span>
      </div>
      <div className="pointer-events-none flex flex-1 flex-col px-4 pt-3.5">
        <h3 className="line-clamp-1 font-display text-h3 font-bold text-ink"><Name /></h3>
        <p className={`mt-1 line-clamp-2 text-b2 leading-snug text-ink-mute ${item.desc ? 'min-h-[2.6em]' : 'h-0'}`}>{item.desc || ''}</p>
      </div>
      <div className="flex items-center justify-between gap-2 px-4 pb-4 pt-3">
        <span className="flex items-baseline gap-1.5">
          {from && <span className="text-cap text-ink-mute">من</span>}
          {sale && <span className="num text-cap text-ink-faint line-through">{egp(listPrice)}</span>}
          <PriceTag value={price} size="lg" tone={soldOut ? 'muted' : 'accent'} />
        </span>
        <AddButton />
      </div>
    </article>
  )
}
