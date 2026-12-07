
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../../context/AdminAuthContext'
import './AdminLayout.css'

function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>CandleLit</h2>
          <span>ADMINISTRATION</span>
        </div>

        <nav className="admin-navigation">
          <p className="admin-nav-heading">WORKSPACE</p>

          <NavLink to="/admin" end className={({ isActive }) =>
            `admin-nav-link ${isActive ? 'active' : ''}`
          }>
            Dashboard
          </NavLink>

          <NavLink to="/admin/products" className={({ isActive }) =>
            `admin-nav-link ${isActive ? 'active' : ''}`
          }>
            Products
          </NavLink>

          <NavLink to="/admin/orders" className={({ isActive }) =>
            `admin-nav-link ${isActive ? 'active' : ''}`
          }>
            Orders
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-store-link">
            ← Back to Customer Store
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-topbar-label">
              CANDLELIT MANAGEMENT
            </span>
            <h1>Admin Workspace</h1>
          </div>

          <div className="admin-topbar-actions">
            <span className="admin-profile">
              {admin?.email || 'Administrator'}
            </span>

            <button
              type="button"
              className="admin-logout-button"
              onClick={handleLogout}
            >
              LOGOUT
            </button>
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default AdminLayout
