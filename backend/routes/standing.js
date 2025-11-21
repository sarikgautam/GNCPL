const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getStandings, updateStanding } = require('../controllers/standingController');

router.get('/', getStandings);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateStanding);

module.exports = router;