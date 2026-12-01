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
          <button className="shop-button">EXPLORE COLLECTION</button>
          <button className="discover-button">DISCOVER YOUR SCENT</button>
        </div>
      </div>

      <div className="hero-visual">
        <img src={heroCandle} alt="CandleLit signature candle" />
      </div>
    </section>
  )
}

export default HeroSection