
const express = require('express')
const cors = require('cors')

const orderRoutes = require('./routes/orderRoutes')
const productRoutes = require('./routes/productRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
}))

app.use(express.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CandleLit API is running successfully!',
  })
})

// Customer orders and Admin order management
app.use('/api/orders', orderRoutes)

// Customer products and Admin product management
app.use('/api/products', productRoutes)

// Admin authentication
app.use('/api/auth', authRoutes)

module.exports = app
