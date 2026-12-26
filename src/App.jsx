import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { TrayProvider } from '@/features/tray/TrayContext.jsx'
import { OffersProvider } from '@/lib/OffersContext.jsx'
import TrayBar from '@/features/tray/TrayBar.jsx'
import TrayPanel from '@/features/tray/TrayPanel.jsx'
import Header from '@/sections/Header.jsx'
import Footer from '@/sections/Footer.jsx'
import Home from '@/pages/Home.jsx'
import MenuPage from '@/pages/MenuPage.jsx'
import DesignSystem from '@/pages/DesignSystem.jsx'
import NotFound from '@/pages/NotFound.jsx'
import Admin from '@/pages/Admin.jsx'
import Track from '@/pages/Track.jsx'
import Driver from '@/pages/Driver.jsx'
import InstallPrompt from '@/components/InstallPrompt.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <OffersProvider>
      <TrayProvider>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/design" element={<DesignSystem />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/track" element={<Track />} />
            <Route path="/d/:token" element={<Driver />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <InstallPrompt />
        <TrayBar />
        <TrayPanel />
      </TrayProvider>
      </OffersProvider>
    </BrowserRouter>
  )
}
