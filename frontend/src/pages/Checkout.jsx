
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { cartItems, cartCount, cartSubtotal } = useCart()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (cartItems.length === 0) {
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
      <div className="checkout-heading">
        <span>✦ ALMOST YOURS ✦</span>
        <h1>Complete Your Order</h1>
        <p>Just a few details before your candles find their home.</p>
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

          <button type="submit" className="checkout-submit">
            CONFIRM ORDER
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
                <span>Quantity: {item.quantity}</span>
                <strong>
                  LKR {(item.price * item.quantity).toLocaleString()}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-total">
            <span>Subtotal</span>
            <strong>LKR {cartSubtotal.toLocaleString()}</strong>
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

      {submitted && (
        <div className="checkout-success-overlay">
          <div
            className="checkout-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <button
              type="button"
              className="checkout-success-close"
              onClick={() => setSubmitted(false)}
              aria-label="Close confirmation"
            >
              ×
            </button>

            <div className="checkout-success-icon">✦</div>

            <span>✦ CANDLELIT ✦</span>

            <h2 id="success-title">Thank You!</h2>

            <p>
              Your details have been entered successfully.
              Thank you for choosing CandleLit.
            </p>

            <p className="checkout-success-note">
              Final order submission will be enabled when the
              backend is connected.
            </p>

            <Link
              to="/shop"
              className="checkout-success-button"
              onClick={() => setSubmitted(false)}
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
