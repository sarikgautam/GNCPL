const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getGalleries, createGallery, updateGallery, deleteGallery } = require('../controllers/galleryController');

router.get('/', getGalleries);
router.post('/', authMiddleware, roleMiddleware(['admin', 'editor']), createGallery);
router.put('/:id', authMiddleware, roleMiddleware(['admin', 'editor']), updateGallery);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteGallery);

module.exports = router;