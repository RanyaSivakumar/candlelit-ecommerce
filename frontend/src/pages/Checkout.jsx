
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Checkout() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    clearCart,
  } = useCart()

  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [orderSubtotal, setOrderSubtotal] = useState(0)

  async function handleSubmit(event) {
    event.preventDefault()

    setSubmitting(true)
    setErrorMessage('')

    const formData = new FormData(event.currentTarget)

    const customer = {
      fullName: formData.get('fullName').trim(),
      phone: formData.get('phone').trim(),
      email: formData.get('email').trim(),
      address: formData.get('address').trim(),
      notes: formData.get('notes').trim(),
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer,
          items: cartItems,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to place your order.')
      }

      // Use the final subtotal calculated by the backend
      setOrderNumber(data.order?._id || '')
      setOrderSubtotal(Number(data.order?.subtotal || 0))

      clearCart()
      setSubmitted(true)
    } catch (error) {
      console.error('Checkout error:', error)

      setErrorMessage(
        error.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (cartItems.length === 0 && !submitted) {
    return (
      <section className="checkout-page">
        <div className="checkout-empty">
          <h1>Your shopping bag is empty.</h1>
          <Link to="/shop">EXPLORE COLLECTION →</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout-page">

      {!submitted && (
        <>
          <div className="checkout-heading">
            <span>✦ ALMOST YOURS ✦</span>
            <h1>Complete Your Order</h1>
            <p>
              Just a few details before your candles find their home.
            </p>
          </div>

          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2>Delivery Information</h2>

              <label>
                Full Name *
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                Contact Number *
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your contact number"
                  required
                />
              </label>

              <label>
                Email Address *
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                />
              </label>

              <label>
                Delivery Address *
                <textarea
                  name="address"
                  placeholder="Enter your complete delivery address"
                  rows="4"
                  required
                />
              </label>

              <label>
                Additional Notes (Optional)
                <textarea
                  name="notes"
                  placeholder="Any special delivery instructions?"
                  rows="3"
                />
              </label>

              {errorMessage && (
                <p className="checkout-error">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="checkout-submit"
                disabled={submitting}
              >
                {submitting ? 'SUBMITTING ORDER...' : 'CONFIRM ORDER'}
              </button>
            </form>

            <aside className="checkout-summary">
              <h2>Your Order</h2>

              <p>{cartCount} items in your bag</p>

              {cartItems.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>

                    {item.isGiftSet ? (
                      <>
                        <span>
                          Occasion: {item.giftOccasion}
                        </span>

                        <span>
                          Recipient: {item.recipientName || 'Not specified'}
                        </span>

                        <span>
                          {item.giftItems?.length || 0} candles in gift set
                        </span>
                      </>
                    ) : (
                      <span>Quantity: {item.quantity}</span>
                    )}

                    <strong>
                      LKR {(item.price * item.quantity).toLocaleString()}
                    </strong>

                    {item.isGiftSet && (
                      <span>
                        Packaging:{' '}
                        {item.packagingCost > 0
                          ? `LKR ${item.packagingCost.toLocaleString()}`
                          : 'FREE'}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              <div className="checkout-total">
                <span>Estimated Subtotal</span>
                <strong>
                  LKR {cartSubtotal.toLocaleString()}
                </strong>
              </div>

              <p className="checkout-delivery-note">
                Delivery charges will be confirmed with your order.
              </p>

              <p className="checkout-payment-note">
                No online payment required. Payment arrangements
                can be confirmed when your order is processed.
              </p>
            </aside>
          </div>
        </>
      )}

      {submitted && (
        <div className="checkout-success-overlay">
          <div
            className="checkout-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <div className="checkout-success-icon">✦</div>

            <span>✦ CANDLELIT ✦</span>

            <h2 id="success-title">Thank You!</h2>

            <p>
              Your order has been successfully submitted.
              Thank you for choosing CandleLit.
            </p>

            {orderNumber && (
              <p className="checkout-order-number">
                Order Reference: {orderNumber}
              </p>
            )}

            <p className="checkout-confirmed-total">
              Order Total: LKR {orderSubtotal.toLocaleString()}
            </p>

            <p className="checkout-success-note">
              Our team will review your order and contact you
              regarding delivery and payment arrangements.
            </p>

            <Link
              to="/shop"
              className="checkout-success-button"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}

export default Checkout
