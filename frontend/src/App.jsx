import logo from './assets/Logo.png'
import heroCandle from './assets/hero-candle.png'
import './App.css'

function App() {
  return (
    <main className="website">
      <div className="announcement-bar">
        <p>✦ A LITTLE LIGHT GOES A LONG WAY ✦</p>
      </div>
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
    <img src={heroCandle} alt="CandleLit signature scented candle" />
  </div>
</section>

<section id="scent-finder" className="scent-finder-section">
  <div className="scent-finder-content">
    <span className="section-eyebrow">
      ✦ YOUR SCENT JOURNEY BEGINS HERE ✦
    </span>

    <h2>
      Not sure what you love?
      <br />
      Let your senses decide.
    </h2>

    <p>
      Discover fragrances that reflect your personality,
      your favourite moments and the atmosphere you love.
    </p>

    <button className="scent-finder-button">
      FIND YOUR SIGNATURE SCENT
      <span> → </span>
    </button>

    <div className="scent-finder-note">
      A little quiz. A scent that feels like you.
    </div>
  </div>

  <div className="scent-finder-art">
    <div className="scent-orbit">
      <span className="scent-moon">☾</span>
      <span className="scent-star star-one">✦</span>
      <span className="scent-star star-two">✧</span>
      <span className="scent-star star-three">✦</span>
      <div className="scent-circle">
        <span>YOUR</span>
        <strong>SCENT</strong>
        <span>YOUR STORY</span>
      </div>
    </div>
  </div>
</section>

    </main>
  )
}

export default App