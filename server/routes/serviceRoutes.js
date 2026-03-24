const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', serviceController.getAllServices);
router.post('/', verifyToken, isAdmin, upload.single('image'), serviceController.createService);
router.put('/:id', verifyToken, isAdmin, upload.single('image'), serviceController.updateService);
router.delete('/:id', verifyToken, isAdmin, serviceController.deleteService);

module.exports = router;
