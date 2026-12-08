
import { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'
import ProductCard from '../common/ProductCard'
import ProductDetailsModal from '../common/ProductDetailsModal'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

function FeaturedFragrances() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedProduct, setSelectedProduct] = useState(null)
  const { addToCart } = useCart()

  // Fetch featured products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_BASE_URL}/api/products`)
        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load featured products.')
        }

        const formattedProducts = data.products.map((product) => ({
          ...product,
          id: product.legacyId,
          price: Number(product.price),
        }))

        setProducts(formattedProducts.slice(0, 3))
      } catch (err) {
        setError(err.message || 'Unable to load featured products.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  function handleViewDetails(product) {
    setSelectedProduct(product)
  }

  function handleCloseModal() {
    setSelectedProduct(null)
  }

  return (
    <>
      <section className="featured-section" id="featured">
        <div className="featured-heading">
          <span>✦ THE CANDLELIT COLLECTION ✦</span>
          <h2>Our Signature Fragrances</h2>
          <p>Beautiful scents, thoughtfully chosen for your moments.</p>
        </div>

        {loading ? (
          <p className="shop-no-results">
            Loading featured fragrances...
          </p>
        ) : error ? (
          <p className="shop-no-results">
            {error}
          </p>
        ) : products.length > 0 ? (
          <div className="featured-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <p className="shop-no-results">
            No featured fragrances are currently available.
          </p>
        )}
      </section>

      <ProductDetailsModal
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  )
}

export default FeaturedFragrances
