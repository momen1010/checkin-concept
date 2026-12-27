import { branches } from '@/data/menu.js'
import { site } from '@/config/site.js'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Button from '@/design/components/Button.jsx'
import { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'

/**
 * Branches — the address, the phone and how ordering works.
 * No opening hours: the restaurant has not given any, and a site must not
 * invent them.
 */
export default function Branches() {
  return (
    <section id="contact" aria-labelledby="branches-title" className="container-page py-section">
      <SectionHeading
        id="branches-title"
        eyebrow="تواصل معنا"
        title="مكاننا ورقمنا"
        lead="الطلب من الموقع بيوصلك، وممكن تكلّمنا على الرقم في أي وقت."
      />

      <Stagger className="mt-8 grid gap-4 md:grid-cols-2">
        {branches.map((b) => (
          <StaggerItem key={b.name}>
            <div className="flex h-full flex-col rounded-lg border border-line bg-surface p-5">
              <div className="flex items-start gap-3">
                <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-h1 font-bold text-ink">{b.name}</h3>
                  <p className="mt-1 text-b1 text-ink-dim">{b.area}</p>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {b.services.map((s) => (
                  <li key={s} className="rounded-pill border border-line px-3 py-1 text-cap font-semibold text-ink-mute">{s}</li>
                ))}
                <li className="rounded-pill border border-line px-3 py-1 text-cap font-semibold text-ink-mute">
                  التوصيل <PriceTag value={site.deliveryFee} size="sm" tone="muted" className="align-middle" />
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button href={`tel:${b.phone || site.phone}`} size="sm">
                  اتصل بالمطعم
                </Button>
                <Button href={b.map} variant="outline" size="sm" target="_blank" rel="noreferrer">
                  افتح على الخريطة
                </Button>
              </div>

              <p className="mt-4 text-b2 text-ink-mute">
                رقم المطعم: <a href={`tel:${b.phone || site.phone}`} className="num font-bold text-accent underline decoration-dotted underline-offset-4" dir="ltr">{b.phone || site.phone}</a>
              </p>
            </div>
          </StaggerItem>
        ))}

        <StaggerItem>
          <div className="flex h-full flex-col justify-between rounded-lg border border-line bg-surface p-5">
            <div>
              <h3 className="font-display text-h1 font-bold text-ink">إزاي تطلب؟</h3>
              <ol className="mt-3 space-y-2 text-b1 text-ink-dim">
                <li>١. اختار أصنافك من المنيو وحطها في السلة.</li>
                <li>٢. اكتب اسمك ورقمك والعنوان.</li>
                <li>٣. أكّد الطلب — بيوصل للمطعم على طول، وتقدر تتابعه برقم المتابعة.</li>
              </ol>
            </div>
            <div className="mt-5">
              <Button to="/menu" size="sm" variant="soft">ابدأ من المنيو</Button>
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  )
}
