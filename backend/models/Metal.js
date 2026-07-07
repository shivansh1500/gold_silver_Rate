const mongoose = require('mongoose');

const metalSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['precious', 'industrial'],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'AUD',
    },
    unit: {
      type: String,
      default: 'g',
    },
    change: {
      type: Number,
      default: 0,
    },
    changePercentage: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Metal', metalSchema);
