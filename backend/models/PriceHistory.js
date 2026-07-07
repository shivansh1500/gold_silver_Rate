const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      lowercase: true,
      index: true,
    },
    price: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

priceHistorySchema.index({ symbol: 1, date: -1 });

module.exports = mongoose.model('PriceHistory', priceHistorySchema);
