
import slowEvenings from '../../assets/slow-evenings-candlelit-exact.jpg'
import freshBeginnings from '../../assets/fresh-beginnings-candlelit-exact.jpg'
import specialMoments from '../../assets/special-moments-candlelit-exact.jpg'
import { Link } from 'react-router-dom'

function AtmosphereSection() {
  return (
    <section className="atmosphere-section" id="shop">
      <div className="atmosphere-heading">
        <span>✦ CURATED FOR YOUR MOMENTS ✦</span>
        <h2>Set the Mood</h2>
        <p>Whatever the moment, there's a fragrance for it.</p>
      </div>

      <div className="atmosphere-grid">
        <div
          className="atmosphere-card"
          style={{ backgroundImage: `url(${slowEvenings})` }}
        >
          <h3>Slow Evenings</h3>
          <p>For moments of comfort and calm.</p>
          <Link
            to="/shop?atmosphere=slow-evenings"
            style={{ color: 'inherit', textDecoration: 'none' }}
            >
            <span>EXPLORE COLLECTION →</span>
            </Link>
        </div>

        <div
          className="atmosphere-card"
          style={{ backgroundImage: `url(${freshBeginnings})` }}
        >
          <h3>Fresh Beginnings</h3>
          <p>For a breath of freshness and renewal.</p>
          <Link
            to="/shop?atmosphere=fresh-beginnings"
            style={{ color: 'inherit', textDecoration: 'none' }}
            >
            <span>EXPLORE COLLECTION →</span>
            </Link>
        </div>

        <div
          className="atmosphere-card"
          style={{ backgroundImage: `url(${specialMoments})` }}
        >
          <h3>Special Moments</h3>
          <p>For memories worth celebrating.</p>
          <Link
            to="/shop?atmosphere=special-moments"
            style={{ color: 'inherit', textDecoration: 'none' }}
            >
            <span>EXPLORE COLLECTION →</span>
            </Link>
        </div>
      </div>
    </section>
  )
}

export default AtmosphereSection
