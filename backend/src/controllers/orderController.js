
const mongoose = require('mongoose')
const Order = require('../models/Order')
const Product = require('../models/Product')

const PREMIUM_PACKAGING_COST = 750

const VALID_GIFT_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Thank You',
  'Just Because',
]

// Create a new customer order using database prices
const createOrder = async (req, res) => {
  try {
    const { customer, items } = req.body

    // Validate customer information
    if (!customer || typeof customer !== 'object') {
      return res.status(400).json({
        success: false,
        message: 'Customer information is required.',
      })
    }

    const normalizedCustomer = {
      fullName: String(customer.fullName || '').trim(),
      phone: String(customer.phone || '').trim(),
      email: String(customer.email || '').trim().toLowerCase(),
      address: String(customer.address || '').trim(),
      notes: String(customer.notes || '').trim(),
    }

    if (
      !normalizedCustomer.fullName ||
      !normalizedCustomer.phone ||
      !normalizedCustomer.email ||
      !normalizedCustomer.address
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required customer details.',
      })
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedCustomer.email)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      })
    }

    // Validate order items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your order must contain at least one item.',
      })
    }

    // Collect all product IDs from regular products and gift sets
    const productIds = []

    for (const item of items) {
      if (!item || typeof item !== 'object') {
        return res.status(400).json({
          success: false,
          message: 'Invalid order item.',
        })
      }

      const quantity = Number(item.quantity)

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Invalid product quantity.',
        })
      }

      if (item.isGiftSet === true) {
        if (
          !Array.isArray(item.giftItems) ||
          item.giftItems.length === 0
        ) {
          return res.status(400).json({
            success: false,
            message: 'A gift set must contain at least one candle.',
          })
        }

        if (!VALID_GIFT_OCCASIONS.includes(item.giftOccasion)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid gift occasion.',
          })
        }

        if (!['standard', 'premium'].includes(item.packaging)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid packaging selection.',
          })
        }

        for (const candle of item.giftItems) {
          const productId = Number(candle.id)

          if (!Number.isInteger(productId) || productId < 1) {
            return res.status(400).json({
              success: false,
              message: 'Invalid candle in gift set.',
            })
          }

          productIds.push(productId)
        }
      } else {
        const productId = Number(item.id)

        if (!Number.isInteger(productId) || productId < 1) {
          return res.status(400).json({
            success: false,
            message: 'Invalid product ID.',
          })
        }

        productIds.push(productId)
      }
    }

    // Retrieve authoritative prices and details from MongoDB
    const uniqueProductIds = [...new Set(productIds)]

    const databaseProducts = await Product.find({
      legacyId: { $in: uniqueProductIds },
      isActive: true,
    }).select('legacyId name category price')

    const productMap = new Map(
      databaseProducts.map((product) => [
        product.legacyId,
        product,
      ])
    )

    // Reject missing or inactive products
    if (productMap.size !== uniqueProductIds.length) {
      return res.status(400).json({
        success: false,
        message: 'One or more selected products are unavailable.',
      })
    }

    // Calculate every order item using database prices
    const orderItems = items.map((item) => {
      const quantity = Number(item.quantity)

      // Personalised gift set
      if (item.isGiftSet === true) {
        const giftCandles = item.giftItems.map((candle) => {
          const product = productMap.get(Number(candle.id))

          return {
            productId: product.legacyId,
            name: product.name,
            price: product.price,
          }
        })

        const candleSubtotal = giftCandles.reduce(
          (total, candle) => total + candle.price,
          0
        )

        const packaging = item.packaging

        const packagingCost =
          packaging === 'premium'
            ? PREMIUM_PACKAGING_COST
            : 0

        return {
          itemType: 'gift-set',
          productId: item.id,
          name: 'Personalised Gift Set',
          category: item.giftOccasion,
          price: candleSubtotal,
          quantity,
          packaging,
          packagingCost,
          giftDetails: {
            occasion: item.giftOccasion,
            recipientName: String(
              item.recipientName || ''
            ).trim(),
            message: String(
              item.giftMessage || ''
            ).trim(),
            candles: giftCandles,
          },
        }
      }

      // Regular candle
      const product = productMap.get(Number(item.id))

      return {
        itemType: 'product',
        productId: product.legacyId,
        name: product.name,
        category: product.category,
        price: product.price,
        quantity,
        packaging: 'standard',
        packagingCost: 0,
      }
    })

    // Calculate authoritative order subtotal
    const subtotal = orderItems.reduce(
      (total, item) =>
        total +
        (item.price + item.packagingCost) * item.quantity,
      0
    )

    // Save the validated order to MongoDB
    const newOrder = await Order.create({
      customer: normalizedCustomer,
      items: orderItems,
      subtotal,
    })

    return res.status(201).json({
      success: true,
      message: 'Your order has been saved successfully!',
      order: newOrder,
    })
  } catch (error) {
    console.error('Order creation error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to process your order. Please try again.',
    })
  }
}

// Get all customer orders for Admin Portal
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    })
  } catch (error) {
    console.error('Get orders error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve orders.',
    })
  }
}

// Get one order by MongoDB ID
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID.',
      })
    }

    const order = await Order.findById(id)

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      })
    }

    return res.status(200).json({
      success: true,
      order,
    })
  } catch (error) {
    console.error('Get order error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve the order.',
    })
  }
}

// Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Confirmed',
      'Processing',
      'Dispatched',
      'Delivered',
      'Cancelled',
    ]

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID.',
      })
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status.',
      })
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Order status updated successfully.',
      order: updatedOrder,
    })
  } catch (error) {
    console.error('Update order status error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update order status.',
    })
  }
}

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
}
