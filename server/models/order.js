const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    totalAmount: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    customerName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    items: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('Received', 'Processing', 'Delivered', 'Cancelled'),
        defaultValue: 'Received',
    },
    paymentMethod: {
        type: DataTypes.ENUM('online', 'cod', 'at_salon'),
        defaultValue: 'cod',
    },
    paymentStatus: {
        type: DataTypes.ENUM('Pending', 'Paid', 'Failed'),
        defaultValue: 'Pending',
    },
    shippingAddress: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
}, {
    timestamps: true,
});

module.exports = Order;
