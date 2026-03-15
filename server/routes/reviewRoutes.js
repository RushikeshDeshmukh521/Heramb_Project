const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Public route: Get all approved reviews
router.get('/approved', reviewController.getApprovedReviews);

// User route: Submit a review (Auth required)
router.post('/submit', verifyToken, reviewController.submitReview);

// Admin routes: Manage reviews (Admin required)
router.get('/admin/all', verifyToken, isAdmin, reviewController.getAllReviewsAdmin);
router.put('/approve/:id', verifyToken, isAdmin, reviewController.approveReview);
router.delete('/:id', verifyToken, isAdmin, reviewController.deleteReview);

module.exports = router;
