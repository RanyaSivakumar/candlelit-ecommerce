
require('dotenv').config()

const app = require('./app')
const connectDB = require('./config/db')

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB()

    // Start Express server after successful database connection
    app.listen(PORT, () => {
      console.log(`CandleLit server is running on port ${PORT}`)
      console.log(`Health check: http://localhost:${PORT}/api/health`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
