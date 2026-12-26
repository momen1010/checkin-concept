import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Button from '@/design/components/Button.jsx'
import Badge from '@/design/components/Badge.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import { items } from '@/data/menu.js'
import { useTray } from '@/features/tray/TrayContext.jsx'
import ItemImage from '@/design/components/ItemImage.jsx'

// the featured meal: the house signature, with a safe fallback so a menu
// change can never leave this button pointing at an item that no longer exists
const bucket = items.find((i) => i.id === 'wg-super-elshary') || items.find((i) => i.available !== false) || items[0]
const ease = [0.2, 0.7, 0.2, 1]

/**
 * Hero — asymmetric editorial split.
 * Type block on the start side, framed photo on the end side with a
 * floating product card. Deliberately different from a centred slider.
 */
export default function Hero() {
  const { add } = useTray()
  const photoRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <section className="relative overflow-hidden">
      {/* giant red disc behind the photo side */}
      <div aria-hidden className="absolute -end-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-red-600/10" />
      <div aria-hidden className="absolute -bottom-56 -start-48 h-[30rem] w-[30rem] rounded-full bg-yellow-400/20" />

      <div className="shell relative grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-24">
        {/* Type block */}
        <div className="relative z-10 lg:col-span-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }}>
            <span className="sticker -rotate-2">راعي اللمة الخلوة</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08, ease }}
            className="mt-6 text-d1 font-extrabold leading-[0.95] text-balance"
          >
            القرمشة
            <br />
            اللي <span className="relative inline-block text-red-600">
              بتتسمع
              <svg aria-hidden viewBox="0 0 220 22" className="absolute -bottom-1 start-0 w-full text-yellow-400" preserveAspectRatio="none"><path d="M4 16 C 60 6, 160 6, 216 12" stroke="currentColor" strokeWidth="9" fill="none" strokeLinecap="round" /></svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-6 max-w-md text-b1 text-ink-soft"
          >
            فراخ متبلة ١٢ ساعة ومحمرة على دفعتين. قشرة هشة، قلب طري،
            وصوصات بيت الصنع. دي مش وجبة، دي عادة.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button to="/menu" size="lg">شوف المنيو كله</Button>
            {bucket && (
              <Button variant="outline" size="lg" onClick={() => add(bucket)}>
                جرّب الوجبة
                <PriceTag value={bucket.price} size="sm" className="text-ink-soft" />
              </Button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex items-center justify-between gap-3 sm:justify-start sm:gap-x-8"
          >
            <div><span className="num font-display text-h2 sm:text-h1 font-extrabold text-red-600">١٢</span><span className="block text-b2 text-ink-mute">ساعة تتبيلة</span></div>
            <div className="h-9 w-px bg-line" aria-hidden />
            <div><span className="num font-display text-h2 sm:text-h1 font-extrabold text-red-600">٢×</span><span className="block text-b2 text-ink-mute">تحمير مزدوج</span></div>
            <div className="h-9 w-px bg-line" aria-hidden />
            <div><span className="num font-display text-h2 sm:text-h1 font-extrabold text-red-600">٣٨K</span><span className="block text-b2 text-ink-mute">متابع بيحبوا القرمشة</span></div>
          </motion.div>
        </div>

        {/* Photo block */}
        <motion.div
          ref={photoRef}
          initial={{ opacity: 0, scale: 0.96, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-xl border border-line shadow-lg">
            <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-cream">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(200,16,46,0.10),transparent_60%)]" />
              <img src="/images/logo-mark.png" alt="مطعم الشريعي" className="relative h-2/3 w-auto object-contain" />
            </div>
          </div>

          {/* floating product card */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -2 }} transition={{ duration: 0.55, delay: 0.42, ease }}
            className="absolute -bottom-6 end-6 flex items-center gap-3 rounded-lg border border-line bg-paper p-3 pe-4 shadow-lg sm:end-10"
          >
            <ItemImage src={bucket.img} name={bucket.name} className="h-14 w-14 rounded-md" />
            <div>
              <div className="font-display text-b1 font-bold">{bucket.name}</div>
              <div className="flex items-center gap-2">
                <PriceTag value={bucket.price} size="sm" />
                <Badge tone="yellow">الأكثر طلباً</Badge>
              </div>
            </div>
          </motion.div>

          {/* corner sticker */}
          <motion.span
            initial={{ opacity: 0, scale: 0.6, rotate: 10 }} animate={{ opacity: 1, scale: 1, rotate: 6 }} transition={{ duration: 0.5, delay: 0.55, ease }}
            className="sticker absolute -top-4 start-8"
          >
            <span className="inline-flex items-center gap-1.5">
              طازة من الزيت
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-red-600" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4-4 5-4 10a4 4 0 0 0 8 0c0-2-1-3-1-3s-0.5 2-1.5 2c-1 0-1.5-1-1.5-2C12 6 13.5 4 12 2z"/></svg>
            </span>
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
