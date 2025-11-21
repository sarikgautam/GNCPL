// MongoDB Schema: Gallery
const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  images: [{ type: String }], // Cloudinary URLs
  match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' },
  album: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Gallery', gallerySchema);