const mongoose = require("mongoose");

const PricesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    short_description: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    info: {
      type: String,
      required: true,
    },
    currency: {
      type: String,
      required: true,
      default: "INR", // Default to USD if no currency is provided
    },
    duration: {
      type: String,
      required: true,
    },
    discounted_price: {
      type: String,
      require: true,
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    original_price: {
      type: Number,
      required: false,
      min: 0, // Ensure the price is not negative
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

const Prices = mongoose.model("Prices", PricesSchema);

module.exports.Prices = Prices;
