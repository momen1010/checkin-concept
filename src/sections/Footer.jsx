import { Link } from 'react-router-dom'
import { Wordmark } from './Header.jsx'
import { site } from '@/config/site.js'
import { categories } from '@/data/menu.js'

const QUICK = [
  { to: '/', label: 'الرئيسية' },
  { to: '/menu', label: 'المنيو' },
  { to: '/track', label: 'تتبع الطلب' },
  { to: '/#contact', label: 'تواصل معنا' },
]

const Icon = ({ children }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-accent">
    {children}
  </svg>
)

/** Footer — brand, the way round the site, the sections, and how to reach us. */
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer role="contentinfo" className="relative border-t border-line bg-canvas-deep">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-accent to-transparent" />

      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="space-y-4">
          <Wordmark />
          <p className="max-w-xs text-b2 leading-relaxed text-ink-mute">
            {site.tagline} — فطائر وبيتزا وشاورما وكريب وحواوشي، من قلب {site.address}.
          </p>
        </div>

        <nav aria-label="روابط سريعة">
          <h2 className="mb-4 font-display text-b1 font-bold text-ink">روابط سريعة</h2>
          <ul className="space-y-2 text-b2">
            {QUICK.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-mute transition-colors duration-2 hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="أقسام المنيو">
          <h2 className="mb-4 font-display text-b1 font-bold text-ink">أقسام المنيو</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-b2">
            {categories.slice(0, 10).map((c) => (
              <li key={c.id}>
                <Link to={`/menu#${c.id}`} className="text-ink-mute transition-colors duration-2 hover:text-accent">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-display text-b1 font-bold text-ink">تواصل معنا</h2>
          <ul className="space-y-3 text-b2 text-ink-mute">
            <li className="flex items-center gap-2">
              <Icon><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></Icon>
              <a href={`tel:${site.phone}`} className="num font-semibold text-ink transition-colors hover:text-accent" dir="ltr">{site.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Icon><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Icon>
              <span>{site.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></Icon>
              <span>توصيل بـ <span className="num font-semibold text-ink">{site.deliveryFee}</span> ج.م</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-cap text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name} — كل الحقوق محفوظة</p>
          <p>الصور توضيحية لنوع الأطباق، مش صور أطباق المطعم نفسه.</p>
        </div>
      </div>
    </footer>
  )
}
