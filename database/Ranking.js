// MongoDB Schema: Ranking
const mongoose = require('mongoose');

const rankingSchema = new mongoose.Schema({
  player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
  type: { type: String, enum: ['batsman', 'bowler', 'mvp'], required: true },
  value: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ranking', rankingSchema);