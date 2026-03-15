const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, appointmentController.bookAppointment);
router.get('/my', verifyToken, appointmentController.getUserAppointments);
router.get('/availability', appointmentController.checkAvailability);

module.exports = router;
