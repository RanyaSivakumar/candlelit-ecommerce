
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import products from '../data/products'
import ProductCard from '../components/common/ProductCard'
import ProductDetailsModal from '../components/common/ProductDetailsModal'

const atmosphereTitles = {
  'slow-evenings': 'Slow Evenings',
  'fresh-beginnings': 'Fresh Beginnings',
  'special-moments': 'Special Moments',
}

const getUniqueValues = (key) =>
  [...new Set(products.map((product) => product[key]))].sort()

const filterGroups = [
  { key: 'category', title: 'Category', options: getUniqueValues('category') },
  { key: 'fragranceFamily', title: 'Fragrance Family', options: getUniqueValues('fragranceFamily') },
  { key: 'candleType', title: 'Candle Type', options: getUniqueValues('candleType') },
  { key: 'intensity', title: 'Intensity', options: getUniqueValues('intensity') },
  { key: 'mood', title: 'Mood', options: getUniqueValues('mood') },
  { key: 'room', title: 'Room', options: getUniqueValues('room') },
  { key: 'waxType', title: 'Wax Type', options: getUniqueValues('waxType') },
]

function Shop() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchParams] = useSearchParams()

  const { addToCart } = useCart()

  const [searchQuery, setSearchQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')

  const [filters, setFilters] = useState({
    category: [],
    fragranceFamily: [],
    candleType: [],
    intensity: [],
    mood: [],
    room: [],
    waxType: [],
  })

  const selectedAtmosphere = searchParams.get('atmosphere')
  const heading = atmosphereTitles[selectedAtmosphere] || 'Find Your Candle'

  function handleFilterChange(key, value, checked) {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [key]: checked
        ? [...previousFilters[key], value]
        : previousFilters[key].filter((item) => item !== value),
    }))
  }

  function clearFilters() {
    setSearchQuery('')
    setMinPrice('')
    setMaxPrice('')
    setSortOrder('featured')

    setFilters({
      category: [],
      fragranceFamily: [],
      candleType: [],
      intensity: [],
      mood: [],
      room: [],
      waxType: [],
    })
  }

  const filteredProducts = products.filter((product) => {
    const matchesAtmosphere =
      !selectedAtmosphere ||
      product.atmospheres?.includes(selectedAtmosphere)

    const searchableText = [
      product.name,
      product.category,
      product.candleType,
      product.fragranceFamily,
      product.notes,
      product.intensity,
      product.mood,
      product.room,
      product.waxType,
    ].join(' ').toLowerCase()

    const matchesSearch = searchableText.includes(
      searchQuery.trim().toLowerCase()
    )

    const matchesFilters = filterGroups.every((group) => {
      const selectedValues = filters[group.key]

      return (
        selectedValues.length === 0 ||
        selectedValues.includes(product[group.key])
      )
    })

    const matchesMinPrice =
      minPrice === '' || product.price >= Number(minPrice)

    const matchesMaxPrice =
      maxPrice === '' || product.price <= Number(maxPrice)

    return (
      matchesAtmosphere &&
      matchesSearch &&
      matchesFilters &&
      matchesMinPrice &&
      matchesMaxPrice
    )
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOrder) {
      case 'price-low':
        return a.price - b.price

      case 'price-high':
        return b.price - a.price

      case 'name-az':
        return a.name.localeCompare(b.name)

      case 'name-za':
        return b.name.localeCompare(a.name)

      default:
        return a.id - b.id
    }
  })

  return (
    <>
      <section className="featured-section shop-section" id="shop">
        <div className="featured-heading">
          <span>✦ EXPLORE THE COLLECTION ✦</span>
          <h2>{heading}</h2>
          <p>
            {selectedAtmosphere
              ? `Discover candles curated for ${heading.toLowerCase()}.`
              : 'Discover a fragrance for every mood, moment and space.'}
          </p>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <div className="shop-sidebar-heading">
              <h3>FILTER BY</h3>
              <button type="button" onClick={clearFilters}>
                CLEAR ALL
              </button>
            </div>

            {filterGroups.map((group) => (
              <div className="shop-filter-group" key={group.key}>
                <h4>{group.title}</h4>

                {group.options.map((option) => (
                  <label className="shop-filter-option" key={option}>
                    <input
                      type="checkbox"
                      checked={filters[group.key].includes(option)}
                      onChange={(event) =>
                        handleFilterChange(
                          group.key,
                          option,
                          event.target.checked
                        )
                      }
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            ))}

            <div className="shop-filter-group shop-price-filter">
              <h4>Price Range (LKR)</h4>

              <label>
                Minimum Price
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  placeholder="e.g. 1500"
                />
              </label>

              <label>
                Maximum Price
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  placeholder="e.g. 3000"
                />
              </label>
            </div>
          </aside>

          <div className="shop-main">
            <div className="shop-search">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search candles, fragrances and notes..."
                aria-label="Search candles"
              />
            </div>

            <div className="shop-toolbar">
              <p className="shop-results-count">
                Showing {sortedProducts.length} of {products.length} candles
              </p>

              <label className="shop-sort">
                Sort By
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-az">Name: A to Z</option>
                  <option value="name-za">Name: Z to A</option>
                </select>
              </label>
            </div>

            {sortedProducts.length > 0 ? (
              <div className="featured-grid">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={setSelectedProduct}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <p className="shop-no-results">
                No candles found. Try changing your search or filters.
              </p>
            )}
          </div>
        </div>
      </section>

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}

export default Shop
