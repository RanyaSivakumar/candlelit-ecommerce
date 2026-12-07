
const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    // Preserves the existing numeric IDs used by the frontend
    legacyId: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    candleType: {
      type: String,
      required: true,
      trim: true,
    },

    fragranceFamily: {
      type: String,
      required: true,
      trim: true,
    },

    notes: {
      type: String,
      required: true,
      trim: true,
    },

    intensity: {
      type: String,
      required: true,
    },

    mood: {
      type: String,
      required: true,
    },

    room: {
      type: String,
      required: true,
    },

    waxType: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    badge: {
      type: String,
      default: '',
    },

    image: {
      type: String,
      required: true,
    },

    atmospheres: {
      type: [String],
      default: [],
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Product', productSchema)
