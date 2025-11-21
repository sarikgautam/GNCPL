const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getPlayers, createPlayer, updatePlayer, deletePlayer } = require('../controllers/playerController');

router.get('/', getPlayers);
router.post('/', authMiddleware, roleMiddleware(['admin']), createPlayer);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updatePlayer);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deletePlayer);

module.exports = router;