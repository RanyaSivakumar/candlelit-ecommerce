
const mongoose = require('mongoose')
const Order = require('../models/Order')

// Create a new customer order
const createOrder = async (req, res) => {
  try {
    const { customer, items } = req.body

    if (!customer || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Customer information and order items are required.',
      })
    }

    const orderItems = items.map((item) => {
      const isGiftSet = item.isGiftSet === true
      const packaging =
        isGiftSet && item.packaging === 'premium' ? 'premium' : 'standard'

      const packagingCost = packaging === 'premium' ? 750 : 0

      return {
        itemType: isGiftSet ? 'gift-set' : 'product',
        productId: item.id,
        name: item.name,
        category: item.category,
        price: Number(item.price),
        quantity: Number(item.quantity),
        packaging,
        packagingCost,
        giftDetails: isGiftSet
          ? {
              occasion: item.giftOccasion,
              recipientName: item.recipientName,
              message: item.giftMessage,
              candles: item.giftItems || [],
            }
          : undefined,
      }
    })

    const invalidItem = orderItems.some(
      (item) =>
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
    )

    if (invalidItem) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product price or quantity.',
      })
    }

    const subtotal = orderItems.reduce(
      (total, item) =>
        total + (item.price + item.packagingCost) * item.quantity,
      0
    )

    const newOrder = await Order.create({
      customer,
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

    return res.status(400).json({
      success: false,
      message: 'Unable to create your order. Please check your details.',
    })
  }
}

// Get all customer orders for the Admin Portal
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })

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

// Get one order by its MongoDB ID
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

// Update an order status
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
