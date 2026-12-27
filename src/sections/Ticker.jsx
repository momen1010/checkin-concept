import Marquee from '@/design/components/Marquee.jsx'
import { ticker } from '@/data/menu.js'

/** Ticker — the thin yellow band that carries the brand voice between sections. */
export default function Ticker() {
  return (
    <div className="grain border-y border-on-accent/15 bg-accent py-2.5 text-on-accent">
      <Marquee items={ticker} sepClassName="text-on-accent/50" />
    </div>
  )
}
