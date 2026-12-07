
import { useCallback, useEffect, useState } from 'react'
import { useAdminAuth } from '../../context/AdminAuthContext'
import './AdminOrders.css'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Dispatched',
  'Delivered',
  'Cancelled',
]

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount || 0)

const formatDate = (date) =>
  new Date(date).toLocaleString('en-LK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function AdminOrders() {
  const { token } = useAdminAuth()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  // Retrieve customer orders from MongoDB
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to retrieve orders.')
      }

      setOrders(data.orders)

      setSelectedOrder((previousOrder) => {
        if (!previousOrder) return null

        return data.orders.find(
          (order) => order._id === previousOrder._id
        ) || null
      })
    } catch (err) {
      setError(err.message || 'Unable to load orders.')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    if (token) {
      fetchOrders()
    }
  }, [token, fetchOrders])

  // Update an order status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId)
      setError('')

      const response = await fetch(
        `${API_BASE_URL}/api/orders/${orderId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update order status.')
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId ? data.order : order
        )
      )

      setSelectedOrder((previousOrder) =>
        previousOrder?._id === orderId ? data.order : previousOrder
      )
    } catch (err) {
      setError(err.message || 'Unable to update order.')
    } finally {
      setUpdatingId(null)
    }
  }

  // Search and filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter

    const search = searchTerm.toLowerCase()

    const matchesSearch =
      (order.customer?.fullName || '').toLowerCase().includes(search) ||
      order._id.toLowerCase().includes(search) ||
      (order.customer?.phone || '').toLowerCase().includes(search)

    return matchesStatus && matchesSearch
  })

  const getOrderReference = (id) =>
    `#${id.slice(-6).toUpperCase()}`

  return (
    <div className="admin-orders">

      {/* Page heading */}
      <div className="admin-orders-heading">
        <div>
          <span className="admin-section-label">CUSTOMER MANAGEMENT</span>
          <h2>Order Management</h2>
          <p>View and manage all CandleLit customer orders.</p>
        </div>

        <button
          className="admin-orders-refresh"
          onClick={fetchOrders}
          disabled={loading}
        >
          ↻ Refresh Orders
        </button>
      </div>

      {error && (
        <div className="admin-orders-error">
          {error}
        </div>
      )}

      {/* Order summary */}
      <div className="admin-order-summary">
        <div>
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div>
          <span>Pending</span>
          <strong>
            {orders.filter((o) => o.status === 'Pending').length}
          </strong>
        </div>

        <div>
          <span>Processing</span>
          <strong>
            {orders.filter((o) => o.status === 'Processing').length}
          </strong>
        </div>

        <div>
          <span>Delivered</span>
          <strong>
            {orders.filter((o) => o.status === 'Delivered').length}
          </strong>
        </div>
      </div>

      {/* Search and filter */}
      <div className="admin-orders-toolbar">
        <input
          type="search"
          placeholder="Search customer, phone or order ID..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Orders</option>

          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Orders table */}
      {loading ? (
        <div className="admin-orders-message">
          Loading customer orders...
        </div>
      ) : (
        <div className="admin-orders-table-wrapper">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td className="admin-order-reference">
                    {getOrderReference(order._id)}
                  </td>

                  <td>
                    <div className="admin-order-customer">
                      <strong>
                        {order.customer?.fullName || 'Customer'}
                      </strong>
                      <span>{order.customer?.phone}</span>
                    </div>
                  </td>

                  <td>{formatDate(order.createdAt)}</td>

                  <td>
                    {order.items.reduce(
                      (total, item) => total + item.quantity,
                      0
                    )}
                  </td>

                  <td className="admin-order-amount">
                    {formatCurrency(order.subtotal)}
                  </td>

                  <td>
                    <select
                      className={`admin-order-status status-${order.status.toLowerCase()}`}
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(event) =>
                        handleStatusChange(order._id, event.target.value)
                      }
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <button
                      className="admin-view-order"
                      onClick={() => setSelectedOrder(order)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="admin-orders-message">
              No orders found.
            </div>
          )}
        </div>
      )}

      {/* Order details modal */}
      {selectedOrder && (
        <div
          className="admin-order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="admin-order-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-order-modal-heading">
              <div>
                <span className="admin-section-label">ORDER DETAILS</span>
                <h3>{getOrderReference(selectedOrder._id)}</h3>
              </div>

              <button
                className="admin-modal-close"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
            </div>

            {/* Customer information */}
            <section className="admin-order-detail-section">
              <h4>Customer Information</h4>

              <p><strong>Name:</strong> {selectedOrder.customer?.fullName}</p>
              <p><strong>Phone:</strong> {selectedOrder.customer?.phone}</p>
              <p><strong>Email:</strong> {selectedOrder.customer?.email}</p>
              <p><strong>Address:</strong> {selectedOrder.customer?.address}</p>

              {selectedOrder.customer?.notes && (
                <p>
                  <strong>Customer Notes:</strong>{' '}
                  {selectedOrder.customer.notes}
                </p>
              )}
            </section>

            {/* Ordered items */}
            <section className="admin-order-detail-section">
              <h4>Ordered Items</h4>

              {selectedOrder.items.map((item, index) => (
                <div className="admin-order-item" key={index}>
                  <div>
                    <strong>{item.name}</strong>

                    <span>
                      Quantity: {item.quantity} × {formatCurrency(item.price)}
                    </span>

                    {item.itemType === 'gift-set' && (
                      <div className="admin-gift-details">
                        <p>
                          <strong>Gift Occasion:</strong>{' '}
                          {item.giftDetails?.occasion}
                        </p>
                        <p>
                          <strong>Recipient:</strong>{' '}
                          {item.giftDetails?.recipientName}
                        </p>
                        <p>
                          <strong>Message:</strong>{' '}
                          {item.giftDetails?.message}
                        </p>
                      </div>
                    )}

                    {item.packaging === 'premium' && (
                      <span>
                        Premium packaging:{' '}
                        {formatCurrency(item.packagingCost)}
                      </span>
                    )}
                  </div>

                  <strong>
                    {formatCurrency(
                      (item.price + item.packagingCost) * item.quantity
                    )}
                  </strong>
                </div>
              ))}
            </section>

            {/* Order information */}
            <section className="admin-order-detail-section">
              <h4>Order Information</h4>

              <p>
                <strong>Order Date:</strong>{' '}
                {formatDate(selectedOrder.createdAt)}
              </p>

              <p>
                <strong>Current Status:</strong> {selectedOrder.status}
              </p>

              <p className="admin-order-modal-total">
                <strong>Order Total:</strong>
                {formatCurrency(selectedOrder.subtotal)}
              </p>
            </section>

            <button
              className="admin-order-modal-done"
              onClick={() => setSelectedOrder(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default AdminOrders
