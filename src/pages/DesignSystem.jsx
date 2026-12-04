import { useEffect, useState } from 'react'
import Button from '@/design/components/Button.jsx'
import Badge from '@/design/components/Badge.jsx'
import Tabs from '@/design/components/Tabs.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import Stat from '@/design/components/Stat.jsx'
import Marquee from '@/design/components/Marquee.jsx'
import MenuItemCard from '@/design/components/MenuItemCard.jsx'
import SectionHeading from '@/design/components/SectionHeading.jsx'
import Reveal from '@/design/components/Reveal.jsx'
import { color, radius } from '@/design/tokens.js'
import { items } from '@/data/menu.js'

const swatches = [
  ['red-900', color.red[900], 'خلفيات داكنة / فوترات ملونة'],
  ['red-700', color.red[700], 'أشرطة ملونة'],
  ['red-600', color.red[600], 'اللون الأساسي: أزرار، روابط فعالة'],
  ['red-500', color.red[500], 'حالة hover'],
  ['yellow-500', color.yellow[500], 'نص فاتح على الأحمر'],
  ['yellow-400', color.yellow[400], 'ستيكرز وهايلايت'],
  ['yellow-200', color.yellow[200], 'تلوين خفيف'],
  ['cream', color.cream, 'خلفية الصفحة'],
  ['paper', color.paper, 'سطح البطاقات'],
  ['ink', color.ink, 'النص الأساسي'],
  ['ink-soft', color.inkSoft, 'نص ثانوي'],
  ['ink-mute', color.inkMute, 'نص مساعد'],
  ['line', color.line, 'حدود وفواصل'],
]

const typeRows = [
  ['text-d1', 'العنوان البطولي', 'text-d1'],
  ['text-d2', 'عنوان قسم كبير', 'text-d2'],
  ['text-d3', 'عنوان قسم', 'text-d3'],
  ['text-h1', 'عنوان بطاقة رئيسي', 'text-h1'],
  ['text-h2', 'عنوان فرعي', 'text-h2'],
  ['text-h3', 'عنوان صغير', 'text-h3'],
  ['text-b1', 'نص أساسي — للقراءة الطويلة والأسطر الوصفية.', 'text-b1 font-body font-normal'],
  ['text-b2', 'نص ثانوي — تفاصيل وملاحظات.', 'text-b2 font-body font-normal'],
  ['text-cap', 'تسمية صغيرة', 'text-cap font-semibold uppercase tracking-[0.18em]'],
]

function Block({ title, children }) {
  return (
    <section className="space-y-5 border-t border-line pt-10">
      <h2 className="font-display text-h1 font-extrabold">{title}</h2>
      {children}
    </section>
  )
}

/** The living reference: every token and component, on one page. */
export default function DesignSystem() {
  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]')
    if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m) }
    const prev = m.content
    m.content = 'noindex, nofollow'
    return () => { m.content = prev }
  }, [])

  const [tab, setTab] = useState('all')
  const sample = items[3]

  return (
    <div className="shell space-y-12 py-section">
      <SectionHeading
        eyebrow="Check-In DS · v1.0"
        title="نظام التصميم"
        lead="كل لون وحجم وظل في الموقع بييجي من ملف التوكنز (src/design/tokens.css). الصفحة دي مرجع حي: بتتغير لما التوكنز تتغير."
      />

      <Block title="الألوان">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {swatches.map(([name, hex, use]) => (
            <div key={name} className="overflow-hidden rounded-lg border border-line bg-paper">
              <div className="h-20" style={{ background: hex }} />
              <div className="p-3">
                <div className="font-display text-b2 font-bold" dir="ltr">--ci-{name}</div>
                <div className="num text-cap text-ink-mute" dir="ltr">{hex}</div>
                <div className="mt-1 text-cap text-ink-soft">{use}</div>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="التايبوغرافي">
        <div className="space-y-6">
          {typeRows.map(([cls, sampleText, applied]) => (
            <div key={cls} className="grid items-baseline gap-2 border-b border-line pb-4 md:grid-cols-12">
              <code dir="ltr" className="text-b2 text-ink-mute md:col-span-3">{cls}</code>
              <span className={`${applied} md:col-span-9`}>{sampleText}</span>
            </div>
          ))}
        </div>
        <p className="text-b2 text-ink-mute">العناوين: Baloo Bhaijaan 2 · النصوص: Rubik. الأرقام دايماً LTR بخاصية .num.</p>
      </Block>

      <Block title="الأزرار">
        <div className="flex flex-wrap items-center gap-3">
          <Button>أساسي</Button>
          <Button variant="dark">داكن</Button>
          <Button variant="yellow">أصفر</Button>
          <Button variant="outline">محدد</Button>
          <Button variant="ghost">شفاف</Button>
          <Button size="sm">صغير</Button>
          <Button size="lg">كبير</Button>
          <Button disabled>معطل</Button>
        </div>
      </Block>

      <Block title="البادجات والأسعار">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>الأكثر طلباً</Badge>
          <Badge tone="yellow">جديد</Badge>
          <Badge tone="ink">حصري</Badge>
          <Badge tone="soft">معلومة</Badge>
          <span className="sticker">ستيكر</span>
        </div>
        <div className="flex items-end gap-6 pt-2">
          <PriceTag value={95} size="sm" />
          <PriceTag value={155} size="md" />
          <PriceTag value={640} size="lg" />
        </div>
      </Block>

      <Block title="التبويبات والماركي">
        <Tabs
          items={[{ id: 'all', name: 'الكل' }, { id: 'chicken', name: 'الفراخ' }, { id: 'burgers', name: 'البرجر' }, { id: 'sides', name: 'الجانبية' }]}
          value={tab}
          onChange={setTab}
        />
        <div className="grain overflow-hidden rounded-lg border-2 border-ink bg-red-600 py-3 text-yellow-400">
          <Marquee items={['قرمشة حقيقية', 'خلطة سرية', 'صوصات بيت الصنع']} />
        </div>
      </Block>

      <Block title="البطاقات والإحصائيات">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="max-w-xs"><MenuItemCard item={sample} /></div>
          <div className="grid content-start gap-6 rounded-lg border border-line bg-paper p-6">
            <Stat value="١٢" label="ساعة تتبيلة" />
            <Stat value="٦" label="أطباق مميزة" />
            <Stat value="٣" label="فروع في العرض" />
          </div>
          <div className="grid grid-cols-3 content-start gap-3 rounded-lg border border-line bg-paper p-6">
            {Object.entries(radius).map(([name, v]) => (
              <div key={name} className="text-center">
                <div className="mx-auto h-12 w-12 border-2 border-red-600" style={{ borderRadius: v > 100 ? '999px' : v }} />
                <div className="mt-1 text-cap text-ink-mute" dir="ltr">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </Block>

      <Block title="الحركة">
        <p className="max-w-xl text-b1 text-ink-soft">
          حركة واحدة ثابتة: عنصر بيطلع من تحت لما يدخل الشاشة (Reveal)، وقوائم بتتدرج (Stagger).
          المدة ٢٢٠–٤٢٠ms بمنحنى cubic-bezier(.2,.7,.2,1). الماركي بيقف عند التحويم،
          وكل الحركة بتقف تماماً مع prefers-reduced-motion.
        </p>
        <Reveal>
          <div className="rounded-lg border-2 border-dashed border-red-600 p-6 text-center font-display text-h3 font-bold text-red-600">
            أنا ظهرت بحركة Reveal 👋
          </div>
        </Reveal>
      </Block>
    </div>
  )
}
