import Button from '@/design/components/Button.jsx'
import Reveal from '@/design/components/Reveal.jsx'

/** CtaBand — the closing pitch, big yellow panel. */
export default function CtaBand() {
  return (
    <section aria-labelledby="cta" className="py-section">
      <div className="shell">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-xl border-2 border-ink bg-yellow-400 px-6 py-14 text-center shadow-lg sm:px-12">
            <span aria-hidden className="absolute -start-10 -top-10 h-40 w-40 rounded-full border-[14px] border-ink/10" />
            <span aria-hidden className="absolute -bottom-14 -end-10 h-52 w-52 rounded-full border-[14px] border-ink/10" />
            <h2 className="text-d2 font-extrabold text-ink">جعان؟ المنيو قدامك</h2>
            <p className="mx-auto mt-4 max-w-md text-b1 text-ink-soft">
              اختار اللي يعجبك، حطه في السلة، وكمّل الطلب في دقيقة. توصيل لمركز الفشن أو استلام من الفرع.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/menu" variant="dark" size="lg">ابدأ الطلب</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
