const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getNews, createNews, updateNews, deleteNews } = require('../controllers/newsController');

router.get('/', getNews);
router.post('/', authMiddleware, roleMiddleware(['admin', 'editor']), createNews);
router.put('/:id', authMiddleware, roleMiddleware(['admin', 'editor']), updateNews);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteNews);

module.exports = router;