const Scorecard = require('../../database/Scorecard');

exports.getScorecards = async (req, res) => {
  try {
    const scorecards = await Scorecard.find().populate('match batting.player bowling.player fallOfWickets.batsman');
    res.json(scorecards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createScorecard = async (req, res) => {
  try {
    const scorecard = new Scorecard(req.body);
    await scorecard.save();
    res.status(201).json(scorecard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateScorecard = async (req, res) => {
  try {
    const scorecard = await Scorecard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(scorecard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteScorecard = async (req, res) => {
  try {
    await Scorecard.findByIdAndDelete(req.params.id);
    res.json({ message: 'Scorecard deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};