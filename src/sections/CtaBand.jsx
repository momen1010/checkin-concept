import Button from '@/design/components/Button.jsx'
import { site } from '@/config/site.js'
import Reveal from '@/design/components/Reveal.jsx'

/**
 * CtaBand — the one full-yellow band on the site.
 * It is the only place the palette inverts, which is what makes it read as a
 * call to action rather than another section.
 */
export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="container-page pb-section">
      <Reveal>
        <div className="grain relative overflow-hidden rounded-xl bg-accent px-6 py-10 text-center sm:px-10 sm:py-12">
          <div aria-hidden className="absolute -end-16 -top-16 h-48 w-48 rounded-full bg-brand/15" />
          <div aria-hidden className="absolute -bottom-20 -start-10 h-56 w-56 rounded-full bg-brand/10" />
          <div className="relative">
            <h2 id="cta-title" className="text-d2 font-bold text-on-accent">
              جاهز تطلب؟
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-b1 text-on-accent/85">
              المنيو كامل على الموقع، والطلب بيوصل للمطعم في ثانية. أو كلمنا على{' '}
              <a href={`tel:${site.phone}`} className="num font-bold underline decoration-2 underline-offset-4" dir="ltr">{site.phone}</a>.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button to="/menu" variant="brand" size="lg">شوف المنيو واطلب</Button>
              <Button href={`https://wa.me/${site.whatsapp}`} variant="outline" size="lg" target="_blank" rel="noreferrer" className="border-on-accent/40 text-on-accent hover:border-on-accent hover:text-on-accent">
                واتساب
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
