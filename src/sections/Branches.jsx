import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal, { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import Badge from '@/design/components/Badge.jsx'
import { branches } from '@/data/menu.js'

/** Branches — real address cards with services, hours, phone and map links. */
export default function Branches() {
  return (
    <section aria-labelledby="branches" className="bg-paper py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="الفروع"
          title="قريبين منك"
          lead="اطلب من أقرب فرع ليك، أو استلم طلبك بنفسك."
        />
        <Stagger className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {branches.map((b) => (
            <StaggerItem key={b.name}>
              <div className="flex h-full flex-col rounded-lg border border-line bg-cream p-6 transition-all duration-2 ease-std hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-pill bg-red-600 text-white">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    </span>
                    <h3 className="font-display text-h2 font-extrabold">{b.name}</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-cap font-semibold text-ink-mute">
                    <span className="size-2 rounded-full bg-green-600" aria-hidden />
                    مفتوح
                  </span>
                </div>
                <p className="mt-4 text-b1 text-ink-soft">{b.area}</p>
                <p className="mt-1 text-b2 text-ink-mute">
                  <span className="font-semibold text-ink">المواعيد: </span>
                  <span className="num">{b.hours}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {b.services.map((s) => <Badge key={s} tone="soft">{s}</Badge>)}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <a href={`tel:${b.phone}`} className="num text-b2 font-semibold text-ink transition-colors hover:text-red-600" dir="ltr">
                    {b.phone}
                  </a>
                  <a href={b.map} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-b2 font-semibold text-red-600 transition-colors hover:text-red-500">
                    شوف على الخريطة
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 13v6H6V6h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
