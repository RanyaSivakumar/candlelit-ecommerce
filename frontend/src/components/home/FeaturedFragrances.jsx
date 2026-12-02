
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import products from '../../data/products'
import ProductCard from '../common/ProductCard'
import ProductDetailsModal from '../common/ProductDetailsModal'

function FeaturedFragrances() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { addToCart } = useCart()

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

        <div className="featured-grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={handleViewDetails}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <ProductDetailsModal
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  )
}

export default FeaturedFragrances
