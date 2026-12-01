import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import HeroSection from './components/home/HeroSection'
import ScentFinder from './components/home/ScentFinder'
import AtmosphereSection from './components/home/AtmosphereSection'
import FeaturedFragrances from './components/home/FeaturedFragrances'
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
      <Footer />

    </main>
  )
}

export default App