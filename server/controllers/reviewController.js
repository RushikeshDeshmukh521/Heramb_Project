const Review = require('../models/review');
const User = require('../models/user');

// Get all approved reviews
exports.getApprovedReviews = async (req, res) => {
    try {
        const reviews = await Review.findAll({
            where: { isApproved: true },
            include: [{ model: User, attributes: ['name'] }]
        });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reviews', error: error.message });
    }
};

// User submit review
exports.submitReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const userId = req.user.id; // From auth middleware

        const review = await Review.create({
            rating,
            comment,
            userId,
            isApproved: false // Requires admin approval
        });

        res.status(201).json({ message: 'Review submitted for approval', review });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting review', error: error.message });
    }
};

// Admin: Get all reviews (pending first)
exports.getAllReviewsAdmin = async (req, res) => {
    try {
        const reviews = await Review.findAll({
            order: [['isApproved', 'ASC'], ['createdAt', 'DESC']],
            include: [{ model: User, attributes: ['name', 'email'] }]
        });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reviews for admin', error: error.message });
    }
};

// Admin: Approve review
exports.approveReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { adminReply } = req.body;

        const review = await Review.findByPk(id);
        if (!review) return res.status(404).json({ message: 'Review not found' });

        review.isApproved = true;
        if (adminReply) review.adminReply = adminReply;
        await review.save();

        res.json({ message: 'Review approved', review });
    } catch (error) {
        res.status(500).json({ message: 'Error approving review', error: error.message });
    }
};

// Admin: Delete review
exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        const review = await Review.findByPk(id);
        if (!review) return res.status(404).json({ message: 'Review not found' });

        await review.destroy();
        res.json({ message: 'Review deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting review', error: error.message });
    }
};
