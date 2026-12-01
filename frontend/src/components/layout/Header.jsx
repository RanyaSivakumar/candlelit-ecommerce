import logo from '../../assets/Logo.png'

function Header() {
  return (
    <header className="site-header">
      <a href="#" className="brand-logo">
        <img src={logo} alt="CandleLit Logo" />
      </a>

      <nav className="navigation">
        <a href="#">Home</a>
        <a href="#shop">Shop</a>
        <a href="#scent-finder">Discover Your Scent</a>
        <a href="#gifting">Gifting</a>
      </nav>

      <button className="cart-button">
        BAG (0)
      </button>
    </header>
  )
}

export default Header