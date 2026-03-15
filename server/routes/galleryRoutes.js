const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route to view gallery
router.get('/', galleryController.getAllGalleryImages);

// Admin routes to manage gallery
router.post('/', verifyToken, isAdmin, upload.single('image'), galleryController.uploadGalleryImage);
router.delete('/:id', verifyToken, isAdmin, galleryController.deleteGalleryImage);

module.exports = router;
