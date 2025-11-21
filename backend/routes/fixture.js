const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { getFixtures, createFixture, updateFixture, deleteFixture } = require('../controllers/fixtureController');

router.get('/', getFixtures);
router.post('/', authMiddleware, roleMiddleware(['admin']), createFixture);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateFixture);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteFixture);

module.exports = router;