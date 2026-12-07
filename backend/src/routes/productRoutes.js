
const express = require('express')

const {
  getProducts,
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController')

const { protectAdmin } = require('../middleware/authMiddleware')

const router = express.Router()

// Customer website: public access to active products
router.get('/', getProducts)

// Admin Portal: protected product management
router.get('/admin', protectAdmin, getAllProducts)
router.post('/', protectAdmin, addProduct)
router.put('/:id', protectAdmin, updateProduct)
router.delete('/:id', protectAdmin, deleteProduct)

module.exports = router
