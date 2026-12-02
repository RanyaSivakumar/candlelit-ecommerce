import { Link } from 'react-router-dom'
import giftImage from '../../assets/candlelit-gift.png'

function GiftingSection() {
  return (
    <section className="gifting-section" id="gifting">
      <div className="gifting-content">
        <span className="gifting-eyebrow">
          ✦ THOUGHTFULLY GIFTED ✦
        </span>

        <h2>
          More than a gift.
          <br />
          A feeling to remember.
        </h2>

        <p>
          Make someone's day a little brighter with thoughtfully
          selected candles, elegant gift packaging and a personal
          message made just for them.
        </p>

        <ul className="gifting-benefits">
          <li>✦ Elegant gift packaging</li>
          <li>✦ Personalised message cards</li>
          <li>✦ Thoughtful gifts for every occasion</li>
        </ul>

        <Link to="/gifting" className="gifting-button">
            EXPLORE GIFTING
            <span> → </span>
        </Link>
      </div>

      <div className="gifting-visual">
        <img
            src={giftImage}
            alt="CandleLit personalised candle gift box with gold ribbon"
            className="gifting-image"
        />
        </div>
    </section>
  )
}

export default GiftingSection
