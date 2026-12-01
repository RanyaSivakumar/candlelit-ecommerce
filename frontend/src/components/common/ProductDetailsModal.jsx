
import { useEffect } from 'react'

function ProductDetailsModal({ product, onClose, onAddToCart }) {
  useEffect(() => {
    if (!product) return

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-name"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          &times;
        </button>

        <div className="modal-product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="modal-product-info">
          <span className="product-category">
            {product.category}
          </span>

          <h2 id="modal-product-name">{product.name}</h2>

          <p>{product.notes}</p>

          <strong>
            LKR {product.price.toLocaleString()}
          </strong>

          <button
            className="modal-add-button"
            type="button"
            onClick={() => onAddToCart(product)}
          >
            ADD TO BAG
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsModal
