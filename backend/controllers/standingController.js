const Standing = require('../../database/Standing');

exports.getStandings = async (req, res) => {
  try {
    const standings = await Standing.find().populate('team');
    res.json(standings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStanding = async (req, res) => {
  try {
    const standing = await Standing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(standing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};