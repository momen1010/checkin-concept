import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Button from '@/design/components/Button.jsx'
import PriceTag from '@/design/components/PriceTag.jsx'
import { categories, items } from '@/data/menu.js'
import { photoFor } from '@/data/foodPhotos.js'
import { site } from '@/config/site.js'

/**
 * Hero — the offer banner: one dish, one line, one action.
 * Every slide is a real menu item and its real price, read from the same data
 * the cards use, so the banner can never disagree with the menu.
 */
const WANTED = ['wg-super-elshary', 'ftm-elshary', 'pz-mix-lohom', 'cr-shawarma', 'wg-shawarma-arabi']

const catName = (id) => categories.find((c) => c.id === id)?.name || ''

export default function Hero() {
  const slides = useMemo(() => {
    const picked = WANTED.map((id) => items.find((i) => i.id === id)).filter(Boolean)
    const rest = items.filter((i) => i.signature && !WANTED.includes(i.id))
    return [...picked, ...rest].slice(0, 4).map((item) => ({
      id: item.id,
      name: item.name,
      cat: item.cat,
      catName: catName(item.cat),
      badge: item.signature ? 'طبق الشريعي' : 'من المنيو',
      price: item.sizes?.length ? Math.min(...item.sizes.map((s) => s.price)) : item.price,
      image: photoFor(item),
      to: `/menu#${item.cat}`,
    }))
  }, [])

  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const s = slides[i]
  const go = useCallback((n) => setI((n + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (paused || reduce || slides.length < 2) return undefined
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000)
    return () => clearInterval(t)
  }, [paused, reduce, slides.length])

  if (!s) return null

  return (
    <section
      aria-roledescription="carousel"
      aria-label="أطباق الشريعي"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-page pt-4 sm:pt-6">
        <div className="grain relative isolate overflow-hidden rounded-xl border border-line bg-surface">
          {/* yellow wash + depth, the only place the page glows */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_40%,rgba(255,212,0,0.26),transparent_58%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-l from-transparent via-canvas/40 to-canvas/85" />

          <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-10">
            <div className="order-2 lg:order-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={s.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? {} : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <span className="inline-flex items-center gap-2 rounded-pill border border-accent/50 bg-accent/10 px-3 py-1 text-cap font-bold text-accent">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {s.badge}
                  </span>

                  <h1 className="mt-4 text-d1 font-bold leading-tight text-ink">{s.name}</h1>
                  <p className="mt-3 max-w-md text-b1 leading-relaxed text-ink-dim">
                    {s.catName} من منيو الشريعي — {site.tagline}، وتوصيل على {site.address}.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button to={s.to} size="lg">اطلب دلوقتي</Button>
                    <Button to="/menu" variant="outline" size="lg">شوف المنيو كله</Button>
                  </div>

                  <p className="mt-5 text-b2 text-ink-dim">
                    يبدأ من <PriceTag value={s.price} size="md" />
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative order-1 lg:order-2">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-lg border border-line bg-surface-soft">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={s.id}
                    src={s.image}
                    alt={s.name}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? {} : { opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </AnimatePresence>
                <div aria-hidden className="scrim-bottom pointer-events-none absolute inset-0" />
                <span className="absolute bottom-3 start-3 rounded-pill bg-canvas/80 px-3 py-1 text-cap font-semibold text-ink-dim backdrop-blur">
                  صورة توضيحية
                </span>
              </div>
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label="العرض السابق"
                className="absolute end-2 top-1/2 z-10 hidden h-11 w-11 sm:grid -translate-y-1/2 place-items-center rounded-full border border-line bg-scrim text-ink backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                aria-label="العرض التالي"
                className="absolute start-2 top-1/2 z-10 hidden h-11 w-11 sm:grid -translate-y-1/2 place-items-center rounded-full border border-line bg-scrim text-ink backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>

              <div className="absolute bottom-3 start-1/2 z-10 flex -translate-x-1/2 items-center gap-1" role="group" aria-label="اختيار العرض">
                {slides.map((x, n) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => setI(n)}
                    aria-label={`العرض ${n + 1}: ${x.name}`}
                    aria-current={n === i ? 'true' : undefined}
                    className="grid h-10 w-7 place-items-center"
                  >
                    <span className={`h-1.5 rounded-full transition-all duration-3 ${n === i ? 'w-6 bg-accent' : 'w-1.5 bg-ink/40 hover:bg-ink/70'}`} />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
