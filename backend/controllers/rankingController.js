const Ranking = require('../../database/Ranking');

exports.getRankings = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const rankings = await Ranking.find(filter).populate('player');
    res.json(rankings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateRanking = async (req, res) => {
  try {
    const ranking = await Ranking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(ranking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};