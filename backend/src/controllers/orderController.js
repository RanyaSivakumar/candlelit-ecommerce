
const Order = require('../models/Order')

// Create a new customer order
const createOrder = async (req, res) => {
  try {
    const { customer, items } = req.body

    // Validate request data
    if (!customer || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Customer information and order items are required.',
      })
    }

    // Calculate order subtotal
    // Premium packaging costs LKR 750 per gift set
    const orderItems = items.map((item) => {
      const isGiftSet = item.isGiftSet === true
      const packaging = isGiftSet && item.packaging === 'premium'
        ? 'premium'
        : 'standard'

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

    // Reject invalid prices or quantities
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

    // Save order to MongoDB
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

module.exports = { createOrder }
