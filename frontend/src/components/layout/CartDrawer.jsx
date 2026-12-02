
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

function CartDrawer({ isOpen, onClose }) {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    removeFromCart,
    updateQuantity,
  } = useCart()

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="cart-drawer-overlay"
      onClick={onClose}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer-header">
          <div>
            <span>✦ YOUR CANDLELIT SELECTION ✦</span>
            <h2 id="cart-drawer-title">
              Shopping Bag ({cartCount})
            </h2>
          </div>

          <button
            type="button"
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="Close shopping bag"
          >
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-drawer-empty">
            <h3>Your bag is waiting.</h3>
            <p>Discover a fragrance for your next special moment.</p>

            <Link to="/shop" onClick={onClose}>
              EXPLORE COLLECTION →
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cartItems.map((item) => (
                <article className="cart-drawer-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-drawer-item-details">
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>LKR {item.price.toLocaleString()}</p>

                    <div className="cart-drawer-item-actions">
                      <div className="cart-drawer-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-drawer-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <div className="cart-drawer-subtotal">
                <span>Subtotal</span>
                <strong>
                  LKR {cartSubtotal.toLocaleString()}
                </strong>
              </div>

              <p>Delivery charges will be confirmed with your order.</p>

              <Link
                to="/checkout"
                className="cart-drawer-checkout"
                onClick={onClose}
            >
                PROCEED TO CHECKOUT
            </Link>
            
              <Link
                to="/shop"
                className="cart-drawer-continue"
                onClick={onClose}
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
