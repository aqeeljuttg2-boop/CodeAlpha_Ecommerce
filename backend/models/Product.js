const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  stock: Number,
  category: String,
  rating: { type: Number, default: 4.5 },
  reviewsCount: { type: Number, default: 1 },
  isFeatured: { type: Boolean, default: false }
});

module.exports = mongoose.model("Product", productSchema);