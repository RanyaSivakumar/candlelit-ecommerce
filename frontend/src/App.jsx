
import { Routes, Route } from 'react-router-dom'

import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import HeroSection from './components/home/HeroSection'
import ScentFinder from './components/home/ScentFinder'
import AtmosphereSection from './components/home/AtmosphereSection'
import FeaturedFragrances from './components/home/FeaturedFragrances'
import GiftingSection from './components/home/GiftingSection'
import Testimonials from './components/home/Testimonials'
import Footer from './components/layout/Footer'
import Shop from './pages/Shop'
import ScentFinderPage from './pages/ScentFinderPage'
import Checkout from './pages/Checkout'
import GiftingPage from './pages/GiftingPage'

import './App.css'

function App() {
  return (
    <main className="website">
      <AnnouncementBar />
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ScentFinder />
              <AtmosphereSection />
              <FeaturedFragrances />
              <GiftingSection />
              <Testimonials />
            </>
          }
        />

        <Route path="/shop" element={<Shop />} />
        <Route path="/scent-finder" element={<ScentFinderPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/gifting" element={<GiftingPage />} />
      </Routes>

      <Footer />
    </main>
  )
}

export default App
