const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  price: { type: Number, required: [true, 'Price is required'] },
  description: { type: String },
  category: { type: String, index: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);