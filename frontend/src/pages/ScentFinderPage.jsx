
import { useEffect, useState } from 'react'
import ProductCard from '../components/common/ProductCard'
import ProductDetailsModal from '../components/common/ProductDetailsModal'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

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

// Match fragrance preferences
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

// Generate recommendations using the existing weighted scoring algorithm
function getRecommendations(answers, products) {
  const rankedProducts = products.map((product) => {
    let score = 0

    if (matchesFragrance(product, answers.fragrance)) score += 4
    if (product.mood === answers.mood) score += 3
    if (product.intensity === answers.intensity) score += 2
    if (product.room === answers.room) score += 1

    return {
      ...product,
      recommendationScore: score,
    }
  })

  rankedProducts.sort(
    (a, b) =>
      b.recommendationScore - a.recommendationScore ||
      a.id - b.id
  )

  return rankedProducts.slice(0, 3)
}

function ScentFinderPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [answers, setAnswers] = useState({
    fragrance: '',
    mood: '',
    intensity: '',
    room: '',
  })

  const [recommendations, setRecommendations] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Retrieve active products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_BASE_URL}/api/products`)
        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load products.')
        }

        const formattedProducts = data.products.map((product) => ({
          ...product,
          id: product.legacyId,
          price: Number(product.price),
        }))

        setProducts(formattedProducts)
      } catch (err) {
        setError(err.message || 'Unable to load the candle collection.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  function handleAnswerChange(question, answer) {
    setAnswers((previous) => ({
      ...previous,
      [question]: answer,
    }))

    setRecommendations([])
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!Object.values(answers).every(Boolean) || products.length === 0) {
      return
    }

    setRecommendations(getRecommendations(answers, products))
  }

  function handleStartAgain() {
    setAnswers({
      fragrance: '',
      mood: '',
      intensity: '',
      room: '',
    })

    setRecommendations([])
    setSelectedProduct(null)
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

      {loading ? (
        <p className="shop-no-results">
          Loading fragrance collection...
        </p>
      ) : error ? (
        <p className="shop-no-results">
          {error}
        </p>
      ) : products.length === 0 ? (
        <p className="shop-no-results">
          No candles are currently available.
        </p>
      ) : (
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
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="scent-recommendations">

          <div className="scent-recommendations-heading">
            <span>✦ CURATED FOR YOU ✦</span>
            <h2>Your Signature Scents</h2>
            <p>
              Three fragrances selected to complement your preferences.
            </p>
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
