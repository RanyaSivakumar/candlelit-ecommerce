
const express = require('express')

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController')

const { protectAdmin } = require('../middleware/authMiddleware')

const router = express.Router()

// Customer website: submit orders without admin login
router.post('/', createOrder)

// Admin Portal: protected order management
router.get('/', protectAdmin, getOrders)
router.get('/:id', protectAdmin, getOrderById)
router.patch('/:id/status', protectAdmin, updateOrderStatus)

module.exports = router
