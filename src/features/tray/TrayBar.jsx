import { AnimatePresence, motion } from 'framer-motion'
import PriceTag from '@/design/components/PriceTag.jsx'
import { useTray } from './TrayContext.jsx'

/** TrayBar — the floating order summary docked at the bottom of the screen. */
export default function TrayBar() {
  const { count, total, setOpen } = useTray()
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
        >
          <button
            onClick={() => setOpen(true)}
            className="grain flex w-full max-w-md items-center justify-between gap-3 rounded-pill bg-ink px-5 py-3 text-cream shadow-lg"
            aria-label={`افتح الطلب: ${count} صنف`}
          >
            <span className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-pill bg-red-600">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6L5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" />
                </svg>
              </span>
              <span className="font-display font-bold">
                {count === 1 ? 'صنف واحد' : `${count} أصناف`}
              </span>
            </span>
            <span className="flex items-center gap-3">
              <PriceTag value={total} size="sm" className="text-yellow-400" />
              <span className="rounded-pill bg-yellow-400 px-3 py-1 font-display text-b-2 font-bold text-ink">أكمل الطلب</span>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
