
const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema(
  {
    itemType: {
      type: String,
      enum: ['product', 'gift-set'],
      required: true,
    },

    productId: {
      type: mongoose.Schema.Types.Mixed,
    },

    name: {
      type: String,
      required: true,
    },

    category: String,

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    packaging: {
      type: String,
      enum: ['standard', 'premium'],
      default: 'standard',
    },

    packagingCost: {
      type: Number,
      default: 0,
      min: 0,
    },

    giftDetails: {
      occasion: String,
      recipientName: String,
      message: String,

      candles: [
        {
          productId: Number,
          name: String,
          price: Number,
        },
      ],
    },
  },
  { _id: false }
)

const orderSchema = new mongoose.Schema(
  {
    customer: {
      fullName: {
        type: String,
        required: true,
        trim: true,
      },

      phone: {
        type: String,
        required: true,
        trim: true,
      },

      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
      },

      address: {
        type: String,
        required: true,
        trim: true,
      },

      notes: {
        type: String,
        default: '',
        trim: true,
      },
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: 'An order must contain at least one item.',
      },
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Confirmed',
        'Processing',
        'Dispatched',
        'Delivered',
        'Cancelled',
      ],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Order', orderSchema)
