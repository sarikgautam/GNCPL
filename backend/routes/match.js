const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getMatches, createMatch, updateMatch, deleteMatch } = require('../controllers/matchController');

router.get('/', getMatches);
router.post('/', authMiddleware, roleMiddleware(['admin']), createMatch);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateMatch);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteMatch);

module.exports = router;