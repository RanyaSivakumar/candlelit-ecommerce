import { Link } from 'react-router-dom'

function ScentFinder() {
  return (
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

        <Link to="/scent-finder" className="scent-finder-button">
            FIND YOUR SIGNATURE SCENT
            <span> → </span>
        </Link>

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
  )
}

export default ScentFinder