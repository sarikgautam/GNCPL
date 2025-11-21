const Player = require('../../database/Player');

exports.getPlayers = async (req, res) => {
  try {
    const { team, role } = req.query;
    let filter = {};
    if (team) filter.team = team;
    if (role) filter.role = role;
    const players = await Player.find(filter).populate('team');
    res.json(players);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createPlayer = async (req, res) => {
  try {
    const { name, photo, role, stats, team, jerseyNumber } = req.body;
    const player = new Player({ name, photo, role, stats, team, jerseyNumber });
    await player.save();
    res.status(201).json(player);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(player);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePlayer = async (req, res) => {
  try {
    await Player.findByIdAndDelete(req.params.id);
    res.json({ message: 'Player deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};