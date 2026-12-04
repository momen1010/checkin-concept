import MenuBoard from '@/sections/MenuBoard.jsx'
import CtaBand from '@/sections/CtaBand.jsx'
import Ticker from '@/sections/Ticker.jsx'

export default function MenuPage() {
  return (
    <>
      <Ticker />
      <MenuBoard full />
      <CtaBand />
    </>
  )
}
