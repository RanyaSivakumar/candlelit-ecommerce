
function ProductCard({
  product,
  onViewDetails = () => {},
  onAddToCart = () => {},
}) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="product-image-placeholder">
            CANDLELIT
          </div>
        )}

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}
      </div>

      <div className="product-card-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>
        <p>{product.notes}</p>

        <strong>
          LKR {product.price.toLocaleString()}
        </strong>

        <div className="product-card-actions">
          <button type="button" onClick={() => onViewDetails(product)}>
            QUICK VIEW
          </button>

          <button type="button" onClick={() => onAddToCart(product)}>
            ADD TO BAG
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
