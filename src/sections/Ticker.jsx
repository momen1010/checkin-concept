import Marquee from '@/design/components/Marquee.jsx'
import { ticker } from '@/data/menu.js'

/** Ticker — the red moving band that carries the brand voice. */
export default function Ticker() {
  return (
    <div className="grain border-y-2 border-ink bg-red-600 py-3 text-yellow-400">
      <Marquee items={ticker} />
    </div>
  )
}
