const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getRankings, updateRanking } = require('../controllers/rankingController');

router.get('/', getRankings);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateRanking);

module.exports = router;