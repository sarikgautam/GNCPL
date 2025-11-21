// MongoDB Schema: Team
const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String }, // Cloudinary URL
  colors: [{ type: String }],
  captain: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
  homeGround: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Team', teamSchema);