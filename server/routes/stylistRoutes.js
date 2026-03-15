const express = require('express');
const router = express.Router();
const stylistController = require('../controllers/stylistController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', stylistController.getAllStylists);
router.post('/', verifyToken, isAdmin, stylistController.createStylist);

module.exports = router;
