const Fixture = require('../../database/Fixture');

exports.getFixtures = async (req, res) => {
  try {
    const fixtures = await Fixture.find().populate('teamA teamB match');
    res.json(fixtures);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createFixture = async (req, res) => {
  try {
    const { match, teamA, teamB, date, venue, status } = req.body;
    const fixture = new Fixture({ match, teamA, teamB, date, venue, status });
    await fixture.save();
    res.status(201).json(fixture);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFixture = async (req, res) => {
  try {
    const fixture = await Fixture.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(fixture);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteFixture = async (req, res) => {
  try {
    await Fixture.findByIdAndDelete(req.params.id);
    res.json({ message: 'Fixture deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};