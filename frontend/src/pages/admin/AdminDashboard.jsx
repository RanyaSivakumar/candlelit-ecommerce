
import { useEffect, useState } from 'react'
import { useAdminAuth } from '../../context/AdminAuthContext'
import './AdminDashboard.css'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount || 0)

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-LK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { token } = useAdminAuth()

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        setError('')

        const requestOptions = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

        const [ordersResponse, productsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/orders`, requestOptions),
          fetch(`${API_BASE_URL}/api/products/admin`, requestOptions),
        ])

        const ordersData = await ordersResponse.json()
        const productsData = await productsResponse.json()

        if (!ordersResponse.ok || !ordersData.success) {
          throw new Error('Unable to retrieve customer orders.')
        }

        if (!productsResponse.ok || !productsData.success) {
          throw new Error('Unable to retrieve products.')
        }

        setOrders(ordersData.orders)
        setProducts(productsData.products)
      } catch (err) {
        setError(err.message || 'Unable to load dashboard information.')
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchDashboardData()
    }
  }, [token])

  const pendingOrders = orders.filter(
    (order) => order.status === 'Pending'
  ).length

  const totalOrderValue = orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((total, order) => total + Number(order.subtotal || 0), 0)

  const recentOrders = orders.slice(0, 5)

  if (loading) {
    return (
      <div className="admin-loading">
        Loading dashboard information...
      </div>
    )
  }

  if (error) {
    return (
      <div className="admin-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Refresh Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <span className="admin-section-label">OVERVIEW</span>
          <h2>Dashboard</h2>
          <p>Welcome to your CandleLit store management dashboard.</p>
        </div>
      </div>

      <div className="dashboard-stat-grid">
        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Total Orders</span>
          <strong>{orders.length}</strong>
          <span className="dashboard-stat-description">
            All customer orders
          </span>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Total Products</span>
          <strong>{products.filter((p) => p.isActive).length}</strong>
          <span className="dashboard-stat-description">
            Active candle products
          </span>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Pending Orders</span>
          <strong>{pendingOrders}</strong>
          <span className="dashboard-stat-description">
            Awaiting processing
          </span>
        </div>

        <div className="dashboard-stat-card">
          <span className="dashboard-stat-label">Order Value</span>
          <strong className="dashboard-value">
            {formatCurrency(totalOrderValue)}
          </strong>
          <span className="dashboard-stat-description">
            Excluding cancelled orders
          </span>
        </div>
      </div>

      <section className="dashboard-recent-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="admin-section-label">LATEST ACTIVITY</span>
            <h3>Recent Orders</h3>
          </div>

          <span className="dashboard-order-count">
            {orders.length} orders
          </span>
        </div>

        {recentOrders.length === 0 ? (
          <div className="dashboard-empty">
            No customer orders have been received yet.
          </div>
        ) : (
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td className="dashboard-order-id">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td>{order.customer?.fullName || 'Customer'}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{formatCurrency(order.subtotal)}</td>

                    <td>
                      <span
                        className={`dashboard-status status-${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard
