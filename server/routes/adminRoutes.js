const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes here require admin privileges
router.use(verifyToken, isAdmin);

// Dashboard Stats
router.get('/stats', adminController.getDashboardStats);

// Services CRUD
router.post('/services', upload.single('image'), adminController.createService);
router.put('/services/:id', upload.single('image'), adminController.updateService);
router.delete('/services/:id', adminController.deleteService);

// Products CRUD
router.post('/products', upload.single('image'), adminController.createProduct);
router.put('/products/:id', upload.single('image'), adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

// Orders CRUD
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:id/status', adminController.updateOrderStatus);

// Appointments
router.get('/appointments', adminController.getAllAppointments);
router.put('/appointments/:id/status', adminController.updateAppointmentStatus);

// Inquiries
router.get('/inquiries', adminController.getAllInquiries);
router.put('/inquiries/:id/status', adminController.updateInquiryStatus);

module.exports = router;
