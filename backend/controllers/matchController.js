const Match = require('../../database/Match');

exports.getMatches = async (req, res) => {
  try {
    const matches = await Match.find().populate('teamA teamB manOfTheMatch scorecard');
    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createMatch = async (req, res) => {
  try {
    const { fixture, teamA, teamB, date, venue, umpire, status } = req.body;
    const match = new Match({ fixture, teamA, teamB, date, venue, umpire, status });
    await match.save();
    res.status(201).json(match);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateMatch = async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(match);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteMatch = async (req, res) => {
  try {
    await Match.findByIdAndDelete(req.params.id);
    res.json({ message: 'Match deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};