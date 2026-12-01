import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import HeroSection from './components/home/HeroSection'
import ScentFinder from './components/home/ScentFinder'
import AtmosphereSection from './components/home/AtmosphereSection'
import FeaturedFragrances from './components/home/FeaturedFragrances'
import GiftingSection from './components/home/GiftingSection'
import Testimonials from './components/home/Testimonials'
import Footer from './components/layout/Footer'
import './App.css'

function App() {
  return (
    <main className="website">
      <AnnouncementBar />
      <Header />
      <HeroSection />
      <ScentFinder />
      <AtmosphereSection />
      <FeaturedFragrances />
      <GiftingSection />
      <Testimonials />
      <Footer />

    </main>
  )
}

export default App