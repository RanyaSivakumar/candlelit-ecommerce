
import { useCallback, useEffect, useState } from 'react'
import { useAdminAuth } from '../../context/AdminAuthContext'
import './AdminProducts.css'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

const emptyForm = {
  name: '',
  category: '',
  candleType: 'Jar',
  fragranceFamily: '',
  notes: '',
  intensity: 'Medium',
  mood: 'Relaxing',
  room: 'Bedroom',
  waxType: 'Soy',
  price: '',
  badge: '',
  image: '',
  atmospheres: '',
}

function AdminProducts() {
  const { token } = useAdminAuth()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  // Get all products from MongoDB
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `${API_BASE_URL}/api/products/admin`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load products.')
      }

      setProducts(data.products)
    } catch (err) {
      setError(err.message || 'Unable to load products.')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    if (token) {
      fetchProducts()
    }
  }, [token, fetchProducts])

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Open empty form for adding a product
  const openAddForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
    setShowForm(true)
  }

  // Open form with existing product details
  const openEditForm = (product) => {
    setEditingId(product.legacyId)

    setForm({
      name: product.name || '',
      category: product.category || '',
      candleType: product.candleType || 'Jar',
      fragranceFamily: product.fragranceFamily || '',
      notes: product.notes || '',
      intensity: product.intensity || 'Medium',
      mood: product.mood || 'Relaxing',
      room: product.room || 'Bedroom',
      waxType: product.waxType || 'Soy',
      price: String(product.price ?? ''),
      badge: product.badge || '',
      image: product.image || '',
      atmospheres: (product.atmospheres || []).join(', '),
    })

    setError('')
    setShowForm(true)
  }

  // Add a new product or update an existing product
  const handleSubmit = async (event) => {
    event.preventDefault()

    const price = Number(form.price)

    if (!Number.isFinite(price) || price <= 0) {
      setError('Please enter a valid product price.')
      return
    }

    const productData = {
      ...form,
      price,
      atmospheres: form.atmospheres
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }

    try {
      setSaving(true)
      setError('')

      const url = editingId
        ? `${API_BASE_URL}/api/products/${editingId}`
        : `${API_BASE_URL}/api/products`

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save product.')
      }

      setShowForm(false)
      setEditingId(null)
      setForm(emptyForm)

      await fetchProducts()
    } catch (err) {
      setError(err.message || 'Unable to save product.')
    } finally {
      setSaving(false)
    }
  }

  // Deactivate or reactivate a product
  const handleToggleStatus = async (product) => {
    const action = product.isActive ? 'deactivate' : 'reactivate'

    if (
      !window.confirm(
        `Are you sure you want to ${action} ${product.name}?`
      )
    ) {
      return
    }

    try {
      setError('')

      const response = await fetch(
        `${API_BASE_URL}/api/products/${product.legacyId}`,
        {
          method: product.isActive ? 'DELETE' : 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          ...(product.isActive
            ? {}
            : {
                body: JSON.stringify({ isActive: true }),
              }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update product.')
      }

      await fetchProducts()
    } catch (err) {
      setError(err.message || 'Unable to update product.')
    }
  }

  return (
    <div className="admin-products">

      {/* Page heading */}
      <div className="admin-products-heading">
        <div>
          <span className="admin-section-label">STORE CATALOGUE</span>
          <h2>Product Management</h2>
          <p>Manage your CandleLit fragrance collection.</p>
        </div>

        <button
          className="admin-add-button"
          onClick={openAddForm}
        >
          + Add New Product
        </button>
      </div>

      {/* Product summary */}
      <div className="admin-product-summary">
        <div>
          <span>Total Products</span>
          <strong>{products.length}</strong>
        </div>

        <div>
          <span>Active Products</span>
          <strong>
            {products.filter((p) => p.isActive).length}
          </strong>
        </div>

        <div>
          <span>Inactive Products</span>
          <strong>
            {products.filter((p) => !p.isActive).length}
          </strong>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="admin-product-error">
          {error}
        </div>
      )}

      {/* Add / Edit product form */}
      {showForm && (
        <form
          className="admin-product-form"
          onSubmit={handleSubmit}
        >
          <h3>
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h3>

          <div className="admin-product-form-grid">

            <label>
              Product Name *
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Category *
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Candle Type *
              <input
                name="candleType"
                value={form.candleType}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Fragrance Family *
              <input
                name="fragranceFamily"
                value={form.fragranceFamily}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Intensity *
              <select
                name="intensity"
                value={form.intensity}
                onChange={handleChange}
              >
                <option>Light</option>
                <option>Medium</option>
                <option>Strong</option>
              </select>
            </label>

            <label>
              Mood *
              <input
                name="mood"
                value={form.mood}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Room *
              <input
                name="room"
                value={form.room}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Wax Type *
              <input
                name="waxType"
                value={form.waxType}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Price (LKR) *
              <input
                type="number"
                name="price"
                min="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Product Badge
              <input
                name="badge"
                value={form.badge}
                onChange={handleChange}
                placeholder="Signature, Popular..."
              />
            </label>

            <label className="admin-form-full">
              Fragrance Notes *
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                required
              />
            </label>

            <label className="admin-form-full">
              Image Path *
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="/images/candle-name.png"
                required
              />
            </label>

            <label className="admin-form-full">
              Atmospheres
              <input
                name="atmospheres"
                value={form.atmospheres}
                onChange={handleChange}
                placeholder="slow-evenings, special-moments"
              />
            </label>

          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-cancel-button"
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
                setError('')
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="admin-save-button"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Add Product'}
            </button>
          </div>
        </form>
      )}

      {/* Products table */}
      {loading ? (
        <p className="admin-products-message">
          Loading products...
        </p>
      ) : (
        <div className="admin-products-table-wrapper">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="admin-product-name">
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                      <span>{product.name}</span>
                    </div>
                  </td>

                  <td>{product.category}</td>
                  <td>{product.candleType}</td>

                  <td>
                    LKR {Number(product.price).toLocaleString('en-LK')}
                  </td>

                  <td>
                    <span
                      className={
                        product.isActive
                          ? 'admin-product-status active'
                          : 'admin-product-status inactive'
                      }
                    >
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td>
                    <div className="admin-product-actions">
                      <button
                        className="admin-edit-button"
                        onClick={() => openEditForm(product)}
                      >
                        Edit
                      </button>

                      <button
                        className="admin-toggle-button"
                        onClick={() => handleToggleStatus(product)}
                      >
                        {product.isActive
                          ? 'Deactivate'
                          : 'Reactivate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {products.length === 0 && (
            <p className="admin-products-message">
              No products found.
            </p>
          )}
        </div>
      )}

    </div>
  )
}

export default AdminProducts
