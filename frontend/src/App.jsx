
import { Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { useAdminAuth } from './context/AdminAuthContext'

// Customer website components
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

// Admin components
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminOrders from './pages/admin/AdminOrders'
import AdminLogin from './pages/admin/AdminLogin'

import './App.css'

// Customer website layout
function CustomerLayout() {
  return (
    <main className="website">
      <AnnouncementBar />
      <Header />
      <Outlet />
      <Footer />
    </main>
  )
}

// Protect Admin Portal routes
function ProtectedAdminLayout() {
  const { isAuthenticated } = useAdminAuth()

  return isAuthenticated
    ? <AdminLayout />
    : <Navigate to="/admin/login" replace />
}

function App() {
  return (
    <Routes>

      {/* Customer website */}
      <Route path="/" element={<CustomerLayout />}>
        <Route
          index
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

        <Route path="shop" element={<Shop />} />
        <Route path="scent-finder" element={<ScentFinderPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="gifting" element={<GiftingPage />} />
      </Route>

      {/* Admin login - outside protected layout */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Portal */}
      <Route path="/admin" element={<ProtectedAdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>

    </Routes>
  )
}

export default App
