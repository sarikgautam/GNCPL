// MongoDB Schema: Match
const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  fixture: { type: mongoose.Schema.Types.ObjectId, ref: 'Fixture' },
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  date: { type: Date, required: true },
  venue: { type: String },
  umpire: { type: String },
  status: { type: String, enum: ['upcoming', 'live', 'finished'], default: 'upcoming' },
  result: { type: String },
  manOfTheMatch: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
  scorecard: { type: mongoose.Schema.Types.ObjectId, ref: 'Scorecard' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Match', matchSchema);