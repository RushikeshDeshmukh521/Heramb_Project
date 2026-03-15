const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Service = sequelize.define('Service', {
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
        type: DataTypes.STRING, // e.g., 'Haircut', 'Treatment', 'Styling', 'Bridal'
        allowNull: false,
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female', 'Unisex'),
        allowNull: false,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    duration: {
        type: DataTypes.INTEGER, // in minutes
        defaultValue: 30,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    imageUrl: {
        type: DataTypes.VIRTUAL,
        get() {
            return this.getDataValue('image');
        },
    },
}, {
    timestamps: true,
});

module.exports = Service;
