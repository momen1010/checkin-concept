import Hero from '@/sections/Hero.jsx'
import Ticker from '@/sections/Ticker.jsx'
import FoodGallery from '@/sections/FoodGallery.jsx'
import SignatureRail from '@/sections/SignatureRail.jsx'
import MenuBoard from '@/sections/MenuBoard.jsx'
import OffersSection from '@/sections/OffersSection.jsx'
import Story from '@/sections/Story.jsx'
import Branches from '@/sections/Branches.jsx'
import CtaBand from '@/sections/CtaBand.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <FoodGallery />
      <OffersSection />
      <MenuBoard />
      <SignatureRail />
      <Branches />
      <Story />
      <CtaBand />
    </>
  )
}
