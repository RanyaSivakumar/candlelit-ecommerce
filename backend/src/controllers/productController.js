
const Product = require('../models/Product')

// Get active products for the customer website
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .select('-__v')
      .sort({ legacyId: 1 })

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    })
  } catch (error) {
    console.error('Get products error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve products.',
    })
  }
}

// Get all products for the Admin Portal
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .select('-__v')
      .sort({ legacyId: 1 })

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    })
  } catch (error) {
    console.error('Get all products error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve all products.',
    })
  }
}

// Add a new product
const addProduct = async (req, res) => {
  try {
    // Automatically generate the next product ID
    const lastProduct = await Product.findOne().sort({ legacyId: -1 })
    const nextId = lastProduct ? lastProduct.legacyId + 1 : 1

    const newProduct = await Product.create({
      ...req.body,
      legacyId: nextId,
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: 'Product added successfully.',
      product: newProduct,
    })
  } catch (error) {
    console.error('Add product error:', error.message)

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to add product.',
    })
  }
}

// Update an existing product
const updateProduct = async (req, res) => {
  try {
    const productId = Number(req.params.id)

    if (!Number.isInteger(productId) || productId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID.',
      })
    }

    // Only allow editable product fields
    const allowedFields = [
      'name',
      'category',
      'candleType',
      'fragranceFamily',
      'notes',
      'intensity',
      'mood',
      'room',
      'waxType',
      'price',
      'badge',
      'image',
      'atmospheres',
      'isActive',
    ]

    const updates = {}

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    })

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid product fields provided.',
      })
    }

    const updatedProduct = await Product.findOneAndUpdate(
      { legacyId: productId },
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      product: updatedProduct,
    })
  } catch (error) {
    console.error('Update product error:', error.message)

    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to update product.',
    })
  }
}

// Deactivate a product instead of permanently deleting it
const deleteProduct = async (req, res) => {
  try {
    const productId = Number(req.params.id)

    if (!Number.isInteger(productId) || productId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID.',
      })
    }

    const deletedProduct = await Product.findOneAndUpdate(
      { legacyId: productId },
      { $set: { isActive: false } },
      { new: true }
    )

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Product deactivated successfully.',
      product: deletedProduct,
    })
  } catch (error) {
    console.error('Delete product error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to deactivate product.',
    })
  }
}

module.exports = {
  getProducts,
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
}
