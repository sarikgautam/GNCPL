const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getTeams, createTeam, updateTeam, deleteTeam } = require('../controllers/teamController');

router.get('/', getTeams);
router.post('/', authMiddleware, roleMiddleware(['admin']), createTeam);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateTeam);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteTeam);

module.exports = router;