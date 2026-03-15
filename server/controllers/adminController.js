const User = require('../models/user');
const Appointment = require('../models/appointment');
const Service = require('../models/service');
const Product = require('../models/product');
const ContactMessage = require('../models/contact_message');
const Order = require('../models/order');
const path = require('path');

function getPublicUploadPath(file) {
    if (!file) return null;
    const folder = path.basename(file.destination);
    return `/uploads/${folder}/${file.filename}`;
}

// Dashboard Overview Stats
exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count({ where: { role: 'user' } });
        const totalAppointments = await Appointment.count();
        const pendingAppointments = await Appointment.count({ where: { status: 'Pending' } });
        const totalServices = await Service.count();
        const totalProducts = await Product.count();
        const pendingInquiries = await ContactMessage.count({ where: { status: 'Pending' } });

        res.json({
            users: totalUsers,
            appointments: {
                total: totalAppointments,
                pending: pendingAppointments
            },
            services: totalServices,
            products: totalProducts,
            inquiries: pendingInquiries
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
};

// Appointment Management
exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            include: [
                { model: User, attributes: ['name', 'email', 'phone'] },
                { model: Service, attributes: ['name', 'price'] }
            ],
            order: [['date', 'DESC'], ['time', 'DESC']]
        });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments', error: error.message });
    }
};

exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'Accepted', 'Rejected', 'Completed'

        const appointment = await Appointment.findByPk(id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        appointment.status = status;
        await appointment.save();

        res.json({ message: `Appointment ${status.toLowerCase()} successfully`, appointment });
    } catch (error) {
        res.status(500).json({ message: 'Error updating appointment', error: error.message });
    }
};

// Inquiry Hub
exports.getAllInquiries = async (req, res) => {
    try {
        const inquiries = await ContactMessage.findAll({ order: [['createdAt', 'DESC']] });
        res.json(inquiries);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching inquiries', error: error.message });
    }
};

exports.updateInquiryStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const inquiry = await ContactMessage.findByPk(id);
        if (!inquiry) return res.status(404).json({ message: 'Inquiry not found' });

        inquiry.status = status;
        await inquiry.save();

        res.json({ message: 'Inquiry status updated', inquiry });
    } catch (error) {
        res.status(500).json({ message: 'Error updating inquiry', error: error.message });
    }
};

// Service Management
exports.createService = async (req, res) => {
    try {
        const { name, description, category, price, duration, gender } = req.body;
        const image = getPublicUploadPath(req.file);

        const service = await Service.create({ name, description, category, price, duration, gender, image });
        res.status(201).json({ message: 'Service created successfully', service });
    } catch (error) {
        res.status(500).json({ message: 'Error creating service', error: error.message });
    }
};

exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, category, price, duration, gender } = req.body;
        const service = await Service.findByPk(id);
        if (!service) return res.status(404).json({ message: 'Service not found' });

        if (req.file) {
            service.image = getPublicUploadPath(req.file);
        }
        service.name = name || service.name;
        service.description = description || service.description;
        service.category = category || service.category;
        service.gender = gender || service.gender;
        service.price = price || service.price;
        service.duration = duration || service.duration;

        await service.save();
        res.json({ message: 'Service updated successfully', service });
    } catch (error) {
        res.status(500).json({ message: 'Error updating service', error: error.message });
    }
};

exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByPk(id);
        if (!service) return res.status(404).json({ message: 'Service not found' });

        await service.destroy();
        res.json({ message: 'Service deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting service', error: error.message });
    }
};

// Product Management
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        const image = getPublicUploadPath(req.file);

        const product = await Product.create({ name, description, price, category, stock, image });
        res.status(201).json({ message: 'Product created successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, stock } = req.body;
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (req.file) {
            product.image = getPublicUploadPath(req.file);
        }
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.stock = stock || product.stock;

        await product.save();
        res.json({ message: 'Product updated successfully', product });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        await product.destroy();
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
};

// Order Management
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const order = await Order.findByPk(id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        await order.save();

        res.json({ message: 'Order status updated', order });
    } catch (error) {
        res.status(500).json({ message: 'Error updating order', error: error.message });
    }
};
