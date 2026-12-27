import { AnimatePresence, motion } from 'framer-motion'
import PriceTag from '@/design/components/PriceTag.jsx'
import { num } from '@/lib/format.js'
import { useTray } from './TrayContext.jsx'

/**
 * TrayBar — the floating order summary, docked at the bottom of the screen.
 * It only exists once there is something in the tray, and it sits above the
 * safe area on a phone.
 */
export default function TrayBar() {
  const { count, total, setOpen, open } = useTray()

  return (
    <AnimatePresence>
      {count > 0 && !open && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <div className="mx-auto w-full max-w-md">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`افتح الطلب: ${count} صنف، الإجمالي ${num(total)} جنيه`}
              className="flex min-h-[56px] w-full items-center justify-between gap-3 rounded-pill bg-accent px-4 font-display text-on-accent shadow-3 transition-colors duration-2 hover:bg-accent-hot"
            >
              <span className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-pill bg-on-accent text-accent" aria-hidden>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" />
                  </svg>
                </span>
                <span className="font-bold">
                  {count === 1 ? 'صنف واحد' : `${num(count)} أصناف`}
                </span>
              </span>
              <span className="flex items-center gap-3">
                <PriceTag value={total} size="sm" tone="onAccent" />
                <span className="rounded-pill bg-on-accent px-3 py-1.5 text-b2 font-bold text-accent">أكمل الطلب</span>
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
