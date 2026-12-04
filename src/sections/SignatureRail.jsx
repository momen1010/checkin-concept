import SectionHeading from '@/design/components/SectionHeading.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import { signature } from '@/data/menu.js'

/** SignatureRail — snap-scrolling showcase of the six hero dishes. */
export default function SignatureRail() {
  return (
    <section aria-labelledby="sig" className="py-section">
      <div className="shell">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="الأكثر طلباً"
            title="الأطباق اللي بتتطلب بالاسم"
            lead="ست أطباق الناس بترجع لها. اسحب وشوفهم كلهم، واضغط أضف لو حابب تجرب الطلب."
          />
          <div className="hidden shrink-0 items-center gap-2 pb-2 text-ink-mute sm:flex" aria-hidden>
            <span className="text-b-2">اسحب</span>
            <svg width="30" height="12" viewBox="0 0 30 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M28 6H3M8 1L3 6l5 5"/></svg>
          </div>
        </div>
      </div>
      <div className="shell bleed-end mt-10 !px-0">
        <div className="rail" role="list">
          {signature.map((item) => (
            <div role="listitem" key={item.id} className="w-[17rem] xs:w-72">
              <MenuItemCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
