
import { useState } from 'react'
import products from '../../data/products'
import ProductCard from '../common/ProductCard'
import ProductDetailsModal from '../common/ProductDetailsModal'

function FeaturedFragrances() {
  const [selectedProduct, setSelectedProduct] = useState(null)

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
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={handleViewDetails}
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
