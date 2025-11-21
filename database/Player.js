// MongoDB Schema: Player
const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  photo: { type: String }, // Cloudinary URL
  role: { type: String, enum: ['Batsman', 'Bowler', 'All-rounder', 'WK'], required: true },
  stats: {
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    strikeRate: { type: Number, default: 0 },
    average: { type: Number, default: 0 },
    matchesPlayed: { type: Number, default: 0 }
  },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  jerseyNumber: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Player', playerSchema);