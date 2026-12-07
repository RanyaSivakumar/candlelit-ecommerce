
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartDrawer from './CartDrawer'
import logo from '../../assets/Logo.png'

function Header() {
  const { cartCount } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  function handleCloseCart() {
    setIsCartOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand-logo">
          <img src={logo} alt="CandleLit Logo" />
        </Link>

        <nav className="navigation">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/scent-finder">Discover Your Scent</Link>
          <Link to="/gifting">Gifting</Link>
        </nav>

        <div className="header-actions">
          <Link to="/admin/login" className="admin-login-button">
            ADMIN LOGIN
          </Link>

          <button
            type="button"
            className="cart-button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            BAG ({cartCount})
          </button>
        </div>
      </header>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={handleCloseCart}
      />
    </>
  )
}

export default Header
