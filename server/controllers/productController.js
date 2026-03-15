const Product = require('../models/product');
const Order = require('../models/order');
const User = require('../models/user');

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await Product.update(req.body, { where: { id } });
        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await Product.destroy({ where: { id } });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
};

exports.checkoutProducts = async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        if (!shippingAddress || !String(shippingAddress).trim()) {
            return res.status(400).json({ message: 'Shipping address is required' });
        }

        const normalizedItems = items
            .filter((item) => item && item.id && String(item.id).startsWith('product-'))
            .map((item) => ({
                id: String(item.id),
                name: String(item.name || 'Product'),
                price: Number(item.price) || 0,
                qty: Number(item.qty) > 0 ? Number(item.qty) : 1,
            }));

        if (normalizedItems.length === 0) {
            return res.status(400).json({ message: 'No product items found in cart' });
        }

        const totalAmount = normalizedItems.reduce((sum, item) => sum + item.price * item.qty, 0);

        const user = await User.findByPk(req.user.id);

        const order = await Order.create({
            userId: req.user.id,
            customerName: user ? user.name : 'Premium Client',
            items: JSON.stringify(normalizedItems),
            totalAmount,
            shippingAddress: String(shippingAddress).trim(),
            paymentStatus: paymentMethod === 'online' ? 'Paid' : 'Pending',
            paymentMethod: paymentMethod || 'cod',
            status: 'Received',
        });

        res.status(201).json({ message: 'Order placed successfully', orderId: order.id, order });
    } catch (error) {
        res.status(500).json({ message: 'Checkout failed', error: error.message });
    }
};
