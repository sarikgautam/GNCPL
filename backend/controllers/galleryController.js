const Gallery = require('../../database/Gallery');

exports.getGalleries = async (req, res) => {
  try {
    const galleries = await Gallery.find().populate('match');
    res.json(galleries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createGallery = async (req, res) => {
  try {
    const gallery = new Gallery(req.body);
    await gallery.save();
    res.status(201).json(gallery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(gallery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteGallery = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: 'Gallery deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};