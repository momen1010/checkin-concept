import { Link } from 'react-router-dom'
import { Wordmark } from './Header.jsx'

/** Footer — brand, links, credits and the demo disclosure. */
export default function Footer() {
  return (
    <footer className="grain border-t border-ink/20 bg-ink py-12 text-cream">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Wordmark onDark />
            <p className="mt-4 max-w-xs text-b-2 text-cream/60">
              فرايد تشيكن بيتعمل صح: تتبيلة ١٢ ساعة، تحمير مزدوج، وصوصات بيت الصنع.
            </p>
          </div>
          <nav aria-label="لينكات سريعة" className="flex flex-col gap-2 text-b-1">
            <span className="mb-1 text-cap font-semibold uppercase tracking-[0.18em] text-yellow-400">روابط</span>
            <Link to="/" className="link-underline w-fit text-cream/80 hover:text-cream">الرئيسية</Link>
            <Link to="/menu" className="link-underline w-fit text-cream/80 hover:text-cream">المنيو</Link>
            <Link to="/design" className="link-underline w-fit text-cream/80 hover:text-cream">نظام التصميم</Link>
          </nav>
          <div className="text-b-2 text-cream/60">
            <span className="mb-2 block text-cap font-semibold uppercase tracking-[0.18em] text-yellow-400">عن المشروع</span>
            <p>
              نموذج تصميمي (Concept) معمول كعرض للمطعم. الصور أصلية مولّدة للمشروع،
              والأسعار والعناوين استرشادية — مش بيانات رسمية للمطعم.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-6 text-cap text-cream/50">
          <span>© ٢٠٢٦ تشك-إن — نسخة تجريبية غير رسمية</span>
          <span dir="ltr">CHECK-IN CONCEPT · DESIGN SYSTEM v1.0</span>
        </div>
      </div>
    </footer>
  )
}
