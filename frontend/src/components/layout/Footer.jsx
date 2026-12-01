
import logo from '../../assets/Logo.png'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <img src={logo} alt="CandleLit Logo" />
          <p>
            Bringing warmth, beauty and fragrance
            to the moments that matter.
          </p>
        </div>

        <div className="footer-links">
          <h3>EXPLORE</h3>
          <a href="#">Home</a>
          <a href="#shop">Shop</a>
          <a href="#featured">Our Collection</a>
          <a href="#scent-finder">Discover Your Scent</a>
        </div>

        <div className="footer-links">
          <h3>HELP & SUPPORT</h3>
          <a href="#">Contact Us</a>
          <a href="#">FAQs</a>
          <a href="#">Delivery Information</a>
          <a href="#">Candle Care</a>
        </div>

        <div className="footer-social">
          <h3>FOLLOW OUR GLOW</h3>
          <p>Stay connected with CandleLit.</p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="TikTok">TikTok</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} CandleLit. All rights reserved.</p>
        <span>Made with warmth & light ✦</span>
      </div>
    </footer>
  )
}

export default Footer
