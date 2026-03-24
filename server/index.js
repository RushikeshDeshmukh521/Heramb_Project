const express = require('express');
const cors = require('cors');
const path = require('path');
const ejs = require('ejs');
const dotenv = require('dotenv');
const sequelize = require('./config/db');
const expressLayouts = require('express-ejs-layouts');

// Import Models
const User = require('./models/user');
const Service = require('./models/service');
const Product = require('./models/product');
const Stylist = require('./models/stylist');
const Appointment = require('./models/appointment');
const ContactMessage = require('./models/contact_message');
const Review = require('./models/review');
const Gallery = require('./models/gallery');
const Order = require('./models/order');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Backward-compatible mapping for legacy gallery records saved under the wrong folder.
app.use('/uploads/gallery', express.static(path.join(__dirname, 'uploads', 'services')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// Render .html templates with EJS syntax support.
app.engine('html', ejs.renderFile);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Associations
User.hasMany(Appointment, { foreignKey: 'userId' });
Appointment.belongsTo(User, { foreignKey: 'userId' });

Service.hasMany(Appointment, { foreignKey: 'serviceId' });
Appointment.belongsTo(Service, { foreignKey: 'serviceId' });

Stylist.hasMany(Appointment, { foreignKey: 'stylistId' });
Appointment.belongsTo(Stylist, { foreignKey: 'stylistId' });

User.hasMany(Review, { foreignKey: 'userId' });
Review.belongsTo(User, { foreignKey: 'userId' });

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/stylists', require('./routes/stylistRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// View Routes
app.get('/', async (req, res) => {
    try {
        const gallery = await Gallery.findAll({
            order: [['createdAt', 'DESC']],
            limit: 8
        });
        res.render('index', { title: 'Home', gallery });
    } catch (error) {
        res.render('index', { title: 'Home', gallery: [] });
    }
});
app.get('/about', (req, res) => res.render('about', { title: 'About' }));

app.get('/services', async (req, res) => {
    try {
        const services = await Service.findAll();
        res.render('services', { title: 'Services', services });
    } catch (error) {
        res.render('services', { title: 'Services', services: [] });
    }
});

app.get('/gallery', async (req, res) => {
    try {
        const gallery = await Gallery.findAll();
        res.render('gallery', { title: 'Gallery', gallery });
    } catch (error) {
        res.render('gallery', { title: 'Gallery', gallery: [] });
    }
});

app.get('/contact', (req, res) => res.render('contact', { title: 'Contact' }));

app.get('/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({ include: [User] });
        res.render('reviews', { title: 'Reviews', reviews });
    } catch (error) {
        res.render('reviews', { title: 'Reviews', reviews: [] });
    }
});

app.get('/shop', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.render('shop', { title: 'Shop', products });
    } catch (error) {
        res.render('shop', { title: 'Shop', products: [] });
    }
});
app.get('/cart', (req, res) => res.render('cart', { title: 'Cart' }));
app.get('/bridal', async (req, res) => {
    try {
        const gallery = await Gallery.findAll({
            order: [['createdAt', 'DESC']],
            limit: 8
        });

        res.render('bridal', { title: 'Bridal', gallery });
    } catch (error) {
        res.render('bridal', { title: 'Bridal', gallery: [] });
    }
});
app.get('/appointment', (req, res) => res.render('appointment', { title: 'Book Appointment' }));
app.get('/auth', (req, res) => res.render('auth', { title: 'Login / Register' }));
app.get('/book', async (req, res) => {
    try {
        const services = await Service.findAll();
        res.render('book', { title: 'Initialize Ritual', services });
    } catch (error) {
        res.render('book', { title: 'Initialize Ritual', services: [] });
    }
});

// Consolidated Admin View Routes
app.get('/admin', async (req, res) => {
    try {
        // Fetch stats if needed for server-side rendering, else just render shell
        res.render('admin/dashboard', { title: 'Admin Dashboard', layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/dashboard', { title: 'Admin Dashboard', layout: 'layouts/admin' });
    }
});

app.get('/admin/services', async (req, res) => {
    try {
        const services = await Service.findAll();
        res.render('admin/services', { title: 'Manage Services', services, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/services', { title: 'Manage Services', services: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/shop', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.render('admin/shop', { title: 'Manage Shop', products, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/shop', { title: 'Manage Shop', products: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/appointments', async (req, res) => {
    try {
        const appointments = await Appointment.findAll({ include: [User] });
        res.render('admin/appointments', { title: 'Manage Appointments', appointments, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/appointments', { title: 'Manage Appointments', appointments: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/gallery', async (req, res) => {
    try {
        const gallery = await Gallery.findAll();
        res.render('admin/gallery', { title: 'Manage Gallery', gallery, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/gallery', { title: 'Manage Gallery', gallery: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/messages', async (req, res) => {
    try {
        const inquiries = await ContactMessage.findAll({ order: [['createdAt', 'DESC']] });
        res.render('admin/messages', { title: 'Manage Inquiries', messages: inquiries, layout: 'layouts/admin' });
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.render('admin/messages', { title: 'Manage Inquiries', messages: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({ include: [User], order: [['createdAt', 'DESC']] });
        res.render('admin/reviews', { title: 'Manage Reviews', reviews, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/reviews', { title: 'Manage Reviews', reviews: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/orders', async (req, res) => {
    try {
        // Assuming Order model exists
        const orders = await Order.findAll({ order: [['createdAt', 'DESC']] });
        res.render('admin/orders', { title: 'Manage Orders', orders, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/orders', { title: 'Manage Orders', orders: [], layout: 'layouts/admin' });
    }
});

app.get('/admin/users', async (req, res) => {
    try {
        const users = await User.findAll();
        res.render('admin/users', { title: 'Manage Users', users, layout: 'layouts/admin' });
    } catch (error) {
        res.render('admin/users', { title: 'Manage Users', users: [], layout: 'layouts/admin' });
    }
});

// End of Admin View Routes
app.get('/admin/appointments', (req, res) => res.render('admin/appointments', { title: 'Manage Appointments', layout: 'layouts/admin' }));
app.get('/admin/messages', (req, res) => res.render('admin/messages', { title: 'Manage Messages', layout: 'layouts/admin' }));
app.get('/admin/gallery', (req, res) => res.render('admin/gallery', { title: 'Manage Gallery', layout: 'layouts/admin' }));
app.get('/admin/reviews', (req, res) => res.render('admin/reviews', { title: 'Manage Reviews', layout: 'layouts/admin' }));
app.get('/admin/orders', (req, res) => res.render('admin/orders', { title: 'Manage Orders', layout: 'layouts/admin' }));
app.get('/admin/login', (req, res) => res.render('admin/login', { title: 'Admin Login', layout: false }));

// Database Sync and Server Start
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully.');

        // Sync models - using { alter: true } to update schema if changed, or { force: false } to not drop
        await sequelize.sync({ alter: true });
        console.log('Database synced.');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
