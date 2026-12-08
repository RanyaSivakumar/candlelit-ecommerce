
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import giftImage from '../assets/candlelit-gift.png'
import { useCart } from '../context/CartContext'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

const occasions = [
  {
    name: 'Birthday',
    description: "A little something to make their day brighter.",
  },
  {
    name: 'Anniversary',
    description: 'Celebrate love and beautiful memories.',
  },
  {
    name: 'Thank You',
    description: 'Express appreciation through a thoughtful gift.',
  },
  {
    name: 'Just Because',
    description: 'Make an ordinary day feel extraordinary.',
  },
]

const PREMIUM_PACKAGING_COST = 750

function GiftingPage() {
  const { addGiftSet } = useCart()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const [selectedOccasion, setSelectedOccasion] = useState('')
  const [selectedProducts, setSelectedProducts] = useState([])
  const [packaging, setPackaging] = useState('standard')
  const [recipientName, setRecipientName] = useState('')
  const [message, setMessage] = useState('')
  const [addedToBag, setAddedToBag] = useState(false)

  // Retrieve active products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setFetchError('')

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
      } catch (error) {
        setFetchError(
          error.message || 'Unable to load the candle collection.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  function toggleProduct(productId) {
    setSelectedProducts((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    )

    setAddedToBag(false)
  }

  const selectedItems = products.filter((product) =>
    selectedProducts.includes(product.id)
  )

  const candleTotal = selectedItems.reduce(
    (total, product) => total + product.price,
    0
  )

  const packagingCost =
    packaging === 'premium' ? PREMIUM_PACKAGING_COST : 0

  const giftTotal = candleTotal + packagingCost

  function handleAddGiftToBag() {
    if (!selectedOccasion || selectedItems.length === 0) return

    addGiftSet({
      occasion: selectedOccasion,
      recipientName,
      message,
      items: selectedItems,
      packaging,
      image: giftImage,
    })

    setAddedToBag(true)
  }

  function handleReset() {
    setSelectedOccasion('')
    setSelectedProducts([])
    setPackaging('standard')
    setRecipientName('')
    setMessage('')
    setAddedToBag(false)
  }

  return (
    <main className="gifting-page">

      {/* Gifting Hero */}
      <section className="gifting-page-hero">
        <div className="gifting-page-content">
          <span>✦ THOUGHTFULLY GIFTED ✦</span>

          <h1>
            More than a gift.
            <br />
            A feeling to remember.
          </h1>

          <p>
            Celebrate life's little moments with thoughtfully
            selected candles, elegant packaging and a personal
            message made just for someone special.
          </p>

          <a href="#gift-builder" className="gifting-page-button">
            CREATE YOUR GIFT →
          </a>
        </div>

        <div className="gifting-page-image">
          <img
            src={giftImage}
            alt="CandleLit luxury candle gift packaging"
          />
        </div>
      </section>

      {/* Gift Occasions */}
      <section className="gift-occasion-section">
        <div className="gift-section-heading">
          <span>✦ EVERY MOMENT DESERVES A LITTLE LIGHT ✦</span>
          <h2>Find the Perfect Gift</h2>
          <p>
            A thoughtful candle for every occasion and every
            person who makes life special.
          </p>
        </div>

        <div className="gift-occasion-grid">
          {occasions.map((occasion, index) => (
            <button
              type="button"
              className={`gift-occasion-card ${
                selectedOccasion === occasion.name ? 'selected' : ''
              }`}
              key={occasion.name}
              onClick={() => {
                setSelectedOccasion(occasion.name)
                setAddedToBag(false)
              }}
              aria-pressed={selectedOccasion === occasion.name}
            >
              <span>0{index + 1}</span>

              <h3>
                {occasion.name === 'Birthday' ? 'Birthdays' :
                  occasion.name === 'Anniversary' ? 'Anniversaries' :
                  occasion.name === 'Thank You' ? 'Thank You' :
                    'Just Because'}
              </h3>

              <p>{occasion.description}</p>

              <small>
                {selectedOccasion === occasion.name
                  ? 'SELECTED ✓'
                  : 'SELECT OCCASION →'}
              </small>
            </button>
          ))}
        </div>
      </section>

      {/* Gift Builder */}
      <section className="gift-builder-section" id="gift-builder">

        <div className="gift-section-heading">
          <span>✦ CREATE SOMETHING PERSONAL ✦</span>
          <h2>Build Your Gift Set</h2>
          <p>
            Select your favourite fragrances and create a gift
            that feels truly personal.
          </p>
        </div>

        {/* Candle Selection */}
        <div className="gift-builder-block">
          <div className="gift-builder-title">
            <span>01</span>
            <div>
              <h3>Choose Your Candles</h3>
              <p>Select one or more fragrances for your gift set.</p>
            </div>
          </div>

          {loading ? (
            <p>Loading candle collection...</p>
          ) : fetchError ? (
            <p className="checkout-error">{fetchError}</p>
          ) : products.length === 0 ? (
            <p>No candles are currently available.</p>
          ) : (
            <div className="gift-product-grid">
              {products.map((product) => {
                const isSelected = selectedProducts.includes(product.id)

                return (
                  <label
                    className={`gift-product-card ${
                      isSelected ? 'selected' : ''
                    }`}
                    key={product.id}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleProduct(product.id)}
                    />

                    <div className="gift-product-image">
                      {product.image && (
                        <img src={product.image} alt={product.name} />
                      )}

                      <span>
                        {isSelected ? '✓ SELECTED' : 'ADD TO GIFT'}
                      </span>
                    </div>

                    <div className="gift-product-info">
                      <span>{product.category}</span>
                      <h4>{product.name}</h4>
                      <p>LKR {product.price.toLocaleString()}</p>
                    </div>
                  </label>
                )
              })}
            </div>
          )}
        </div>

        {/* Packaging Selection */}
        <div className="gift-builder-block">
          <div className="gift-builder-title">
            <span>02</span>
            <div>
              <h3>Choose Your Packaging</h3>
              <p>
                One packaging selection applies to the entire gift set.
              </p>
            </div>
          </div>

          <div className="gift-packaging-options">

            <label
              className={`gift-packaging-card ${
                packaging === 'standard' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="packaging"
                value="standard"
                checked={packaging === 'standard'}
                onChange={() => {
                  setPackaging('standard')
                  setAddedToBag(false)
                }}
              />

              <div>
                <h4>Standard Packaging</h4>
                <p>Simple, elegant CandleLit presentation.</p>
                <strong>FREE</strong>
              </div>
            </label>

            <label
              className={`gift-packaging-card ${
                packaging === 'premium' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="packaging"
                value="premium"
                checked={packaging === 'premium'}
                onChange={() => {
                  setPackaging('premium')
                  setAddedToBag(false)
                }}
              />

              <div>
                <h4>Premium Gift Packaging</h4>
                <p>Luxury gift box, ribbon and elegant presentation.</p>
                <strong>+ LKR 750</strong>
              </div>
            </label>

          </div>
        </div>

        {/* Personal Message */}
        <div className="gift-builder-block">
          <div className="gift-builder-title">
            <span>03</span>
            <div>
              <h3>Add a Personal Touch</h3>
              <p>Make your gift even more meaningful.</p>
            </div>
          </div>

          <div className="gift-personalisation-form">
            <label>
              Recipient's Name
              <input
                type="text"
                value={recipientName}
                onChange={(event) => {
                  setRecipientName(event.target.value)
                  setAddedToBag(false)
                }}
                placeholder="Who is this gift for?"
              />
            </label>

            <label>
              Personal Message
              <textarea
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value)
                  setAddedToBag(false)
                }}
                placeholder="Write a heartfelt message..."
                rows="4"
              />
            </label>
          </div>
        </div>

        {/* Gift Summary */}
        <div className="gift-summary">
          <div>
            <span>✦ YOUR GIFT SUMMARY ✦</span>
            <h3>{selectedOccasion || 'Your Special Gift'}</h3>
            <p>{selectedItems.length} candles selected</p>
          </div>

          <div className="gift-summary-prices">
            <div>
              <span>Candle Subtotal</span>
              <strong>LKR {candleTotal.toLocaleString()}</strong>
            </div>

            <div>
              <span>Packaging</span>
              <strong>
                {packagingCost === 0
                  ? 'FREE'
                  : `LKR ${packagingCost.toLocaleString()}`}
              </strong>
            </div>

            <div className="gift-summary-total">
              <span>Gift Set Total</span>
              <strong>LKR {giftTotal.toLocaleString()}</strong>
            </div>
          </div>

          <button
            type="button"
            className="gift-add-button"
            disabled={
              loading ||
              Boolean(fetchError) ||
              !selectedOccasion ||
              selectedItems.length === 0
            }
            onClick={handleAddGiftToBag}
          >
            ADD GIFT SET TO BAG →
          </button>

          {addedToBag && (
            <div className="gift-added-message">
              Your gift set has been added to your shopping bag!
              <Link to="/shop">Continue shopping</Link>
            </div>
          )}

          <button
            type="button"
            className="gift-reset-button"
            onClick={handleReset}
          >
            START A NEW GIFT
          </button>
        </div>

      </section>

      {/* Personalised Gifts */}
      <section className="gift-personalisation-section">
        <span>✦ A PERSONAL TOUCH ✦</span>
        <h2>Make It Meaningful</h2>
        <p>
          Thoughtfully selected fragrances, elegant packaging
          and a personal message make every CandleLit gift
          something to remember.
        </p>
      </section>

    </main>
  )
}

export default GiftingPage
