
import { useState } from 'react'
import products from '../data/products'
import ProductCard from '../components/common/ProductCard'
import ProductDetailsModal from '../components/common/ProductDetailsModal'

const questions = [
  {
    key: 'fragrance',
    title: 'Which fragrance family do you love?',
    options: ['Floral', 'Woody', 'Fresh & Green', 'Citrus', 'Warm & Spicy', 'Gourmand'],
  },
  {
    key: 'mood',
    title: 'What mood are you looking for?',
    options: ['Relaxing', 'Cozy', 'Romantic', 'Refreshing'],
  },
  {
    key: 'intensity',
    title: 'How strong should your fragrance be?',
    options: ['Light', 'Medium', 'Strong'],
  },
  {
    key: 'room',
    title: 'Where will you enjoy your candle?',
    options: ['Bedroom', 'Living Room', 'Study', 'Kitchen', 'Bathroom', 'Dining Room'],
  },
]

function matchesFragrance(product, preference) {
  if (preference === 'Fresh & Green') {
    return (
      ['Fresh & Green', 'Herbal & Fresh'].includes(product.category) ||
      ['Herbal', 'Aquatic'].includes(product.fragranceFamily)
    )
  }

  if (preference === 'Warm & Spicy') {
    return ['Warm & Spicy', 'Amber'].includes(product.fragranceFamily)
  }

  return (
    product.category === preference ||
    product.fragranceFamily === preference
  )
}

function getRecommendations(answers) {
  const rankedProducts = products.map((product) => {
    let score = 0

    if (matchesFragrance(product, answers.fragrance)) score += 4
    if (product.mood === answers.mood) score += 3
    if (product.intensity === answers.intensity) score += 2
    if (product.room === answers.room) score += 1

    return { ...product, recommendationScore: score }
  })

  rankedProducts.sort(
    (a, b) =>
      b.recommendationScore - a.recommendationScore ||
      a.id - b.id
  )

  return rankedProducts.slice(0, 3)
}

function ScentFinderPage() {
  const [answers, setAnswers] = useState({
    fragrance: '',
    mood: '',
    intensity: '',
    room: '',
  })

  const [recommendations, setRecommendations] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  function handleAnswerChange(question, answer) {
    setAnswers((previous) => ({
      ...previous,
      [question]: answer,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setRecommendations(getRecommendations(answers))
  }

  function handleStartAgain() {
    setAnswers({
      fragrance: '',
      mood: '',
      intensity: '',
      room: '',
    })
    setRecommendations([])
  }

  const allQuestionsAnswered = Object.values(answers).every(Boolean)

  return (
    <section className="scent-quiz-page">
      <div className="scent-quiz-heading">
        <span>✦ YOUR PERSONAL SCENT JOURNEY ✦</span>
        <h1>Find Your Signature Scent</h1>
        <p>
          Four simple questions. Three fragrances chosen around you.
        </p>
      </div>

      <form className="scent-quiz-form" onSubmit={handleSubmit}>
        {questions.map((question, index) => (
          <fieldset className="scent-question" key={question.key}>
            <legend>
              <span>0{index + 1}</span>
              {question.title}
            </legend>

            <div className="scent-options">
              {question.options.map((option) => (
                <label
                  className={`scent-option ${
                    answers[question.key] === option ? 'selected' : ''
                  }`}
                  key={option}
                >
                  <input
                    type="radio"
                    name={question.key}
                    value={option}
                    checked={answers[question.key] === option}
                    onChange={() =>
                      handleAnswerChange(question.key, option)
                    }
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <button
          className="scent-quiz-submit"
          type="submit"
          disabled={!allQuestionsAnswered}
        >
          DISCOVER MY SCENTS →
        </button>
      </form>

      {recommendations.length > 0 && (
        <div className="scent-recommendations">
          <div className="scent-recommendations-heading">
            <span>✦ CURATED FOR YOU ✦</span>
            <h2>Your Signature Scents</h2>
            <p>Three fragrances selected to complement your preferences.</p>
          </div>

          <div className="featured-grid">
            {recommendations.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>

          <button
            type="button"
            className="scent-restart-button"
            onClick={handleStartAgain}
          >
            START AGAIN
          </button>
        </div>
      )}

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  )
}

export default ScentFinderPage
