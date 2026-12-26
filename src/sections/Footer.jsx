import { Link } from 'react-router-dom'
import { Wordmark } from './Header.jsx'

/** Footer — brand, links, credits and the demo disclosure. */
export default function Footer() {
  return (
    <footer className="grain border-t border-ink/20 bg-ink py-12 text-cream">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Wordmark onDark />
            <p className="mt-4 max-w-xs text-b2 text-cream/60">
              مطعم الشريعي — فطائر وبيتزا وشاورما وكريب وحواوشي، من قلب مركز الفشن.
            </p>
          </div>
          <nav aria-label="لينكات سريعة" className="flex flex-col gap-2 text-b1">
            <span className="mb-1 text-cap font-semibold uppercase tracking-[0.18em] text-yellow-400">روابط</span>
            <Link to="/" className="link-underline w-fit text-cream/80 hover:text-cream">الرئيسية</Link>
            <Link to="/menu" className="link-underline w-fit text-cream/80 hover:text-cream">المنيو</Link>
              <Link to="/track" className="link-underline w-fit text-cream/80 hover:text-cream">تتبع الطلب</Link>
          </nav>
          <div className="text-b2 text-cream/60">
            <span className="mb-2 block text-cap font-semibold uppercase tracking-[0.18em] text-yellow-400">عن المشروع</span>
            <p>
              مطعم الشريعي — راعي اللمة الخلوة. اطلب على 01119346488.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-6 text-cap text-cream/50">
          <span>© ٢٠٢٦ مطعم الشريعي — كل الحقوق محفوظة</span>
          <span className="text-cream/40">الصور توضيحية لنوع الأطباق، مش صور أطباق المطعم نفسه.</span>
          <a href="/images/menu/CREDITS.md" className="link-underline text-cream/40 hover:text-cream/70">مصادر الصور</a>
        </div>
      </div>
    </footer>
  )
}
