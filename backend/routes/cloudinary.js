const express = require('express');
const router = express.Router();
const cloudinary = require('../utils/cloudinary');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/upload', authMiddleware, roleMiddleware(['admin', 'editor']), upload.single('image'), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload_stream({ resource_type: 'image' }, (error, result) => {
      if (error) return res.status(500).json({ message: error.message });
      res.json({ url: result.secure_url });
    }).end(req.file.buffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;