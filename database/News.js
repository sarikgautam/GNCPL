// MongoDB Schema: News
const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String }, // Cloudinary URL
  content: { type: String, required: true },
  author: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('News', newsSchema);