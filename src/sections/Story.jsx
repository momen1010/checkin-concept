import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal, { Stagger, StaggerItem } from '@/design/components/Reveal.jsx'
import { steps } from '@/data/menu.js'

/** Story — numbered process, editorial 3-column. */
export default function Story() {
  return (
    <section aria-labelledby="story" className="py-section">
      <div className="shell">
        <SectionHeading
          eyebrow="الطريقة"
          title="ليه القرمشة عندنا حكاية"
          lead="مفيش اختصارات. تلات خطوات ثابتة كل يوم، عشان كل قضمة تطلع نفس الطعم."
        />
        <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {steps.map((s) => (
            <StaggerItem key={s.n}>
              <div className="flex h-full flex-col bg-paper p-8">
                <span className="num font-display text-d2 font-extrabold text-yellow-400 [text-shadow:2px_2px_0_var(--ci-ink)]">{s.n}</span>
                <h3 className="mt-4 font-display text-h1 font-extrabold">{s.title}</h3>
                <p className="mt-3 text-b1 text-ink-soft">{s.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
