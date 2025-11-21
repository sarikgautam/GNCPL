const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getScorecards, createScorecard, updateScorecard, deleteScorecard } = require('../controllers/scorecardController');

router.get('/', getScorecards);
router.post('/', authMiddleware, roleMiddleware(['admin']), createScorecard);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateScorecard);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteScorecard);

module.exports = router;