const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/', contactController.sendMessage);
router.get('/', verifyToken, isAdmin, contactController.getAllMessages);
router.post('/reply/:id', verifyToken, isAdmin, contactController.replyToMessage);

module.exports = router;
