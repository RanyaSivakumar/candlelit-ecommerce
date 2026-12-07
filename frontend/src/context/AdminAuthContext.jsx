
import { createContext, useContext, useState } from 'react'

const AdminAuthContext = createContext(null)

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000'

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('candlelit_admin_token') || ''
  )

  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('candlelit_admin_user') || 'null'
      )
    } catch {
      return null
    }
  })

  const login = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Admin login failed.')
    }

    localStorage.setItem('candlelit_admin_token', data.token)
    localStorage.setItem(
      'candlelit_admin_user',
      JSON.stringify(data.admin)
    )

    setToken(data.token)
    setAdmin(data.admin)

    return data.admin
  }

  const logout = () => {
    localStorage.removeItem('candlelit_admin_token')
    localStorage.removeItem('candlelit_admin_user')

    setToken('')
    setAdmin(null)
  }

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        admin,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)

  if (!context) {
    throw new Error(
      'useAdminAuth must be used inside AdminAuthProvider.'
    )
  }

  return context
}
