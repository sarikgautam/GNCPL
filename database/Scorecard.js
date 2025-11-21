// MongoDB Schema: Scorecard
const mongoose = require('mongoose');

const scorecardSchema = new mongoose.Schema({
  match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' },
  batting: [{
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    runs: Number,
    balls: Number,
    fours: Number,
    sixes: Number,
    strikeRate: Number,
    outType: String
  }],
  bowling: [{
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    overs: Number,
    runs: Number,
    wickets: Number,
    economy: Number
  }],
  extras: {
    wides: Number,
    noBalls: Number,
    legByes: Number,
    byes: Number,
    penalty: Number
  },
  fallOfWickets: [{
    wicket: Number,
    score: Number,
    over: Number,
    batsman: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' }
  }],
  overByOver: [{
    over: Number,
    runs: Number,
    wickets: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scorecard', scorecardSchema);