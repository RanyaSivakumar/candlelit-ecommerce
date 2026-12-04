
const express = require('express')
const cors = require('cors')
const orderRoutes = require('./routes/orderRoutes')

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

// Order routes
app.use('/api/orders', orderRoutes)

module.exports = app
