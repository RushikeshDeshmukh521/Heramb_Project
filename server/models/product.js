const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    image_url: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    gender_target: {
        type: DataTypes.ENUM('Him', 'Her', 'Unisex'),
        defaultValue: 'Unisex',
    },
    imageUrl: {
        type: DataTypes.VIRTUAL,
        get() {
            return this.getDataValue('image') || this.getDataValue('image_url');
        },
    },
}, {
    timestamps: true,
});

module.exports = Product;
