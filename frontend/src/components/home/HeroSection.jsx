
import { Link } from 'react-router-dom'
import heroCandle from '../../assets/hero-candle.png'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-subtitle">THE ART OF CANDLELIGHT</span>

        <h1>
          A little light.
          <br />
          A lasting feeling.
        </h1>

        <p>
          Discover thoughtfully crafted candles that bring warmth,
          beauty and atmosphere to your everyday moments.
        </p>

        <div className="hero-buttons">
          <Link to="/shop" className="shop-button">
            EXPLORE COLLECTION
          </Link>

          <Link to="/scent-finder" className="discover-button">
            DISCOVER YOUR SCENT
          </Link>
        </div>
      </div>

      <div className="hero-visual">
        <img src={heroCandle} alt="CandleLit signature candle" />
      </div>
    </section>
  )
}

export default HeroSection
