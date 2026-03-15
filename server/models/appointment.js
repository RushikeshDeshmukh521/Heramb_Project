const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');
const Service = require('./service');
const Stylist = require('./stylist');

const Appointment = sequelize.define('Appointment', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    time: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Confirmed', 'Completed', 'Cancelled'),
        defaultValue: 'Pending',
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
}, {
    timestamps: true,
});

// Associations defined here or in index.js to avoid circular dependencies issues, 
// strictly speaking, defining them in index.js is safer/cleaner usually, 
// but for simplicity we can export and define in index.js.
// Here I'm just defining columns. FKs will be added via associations.

module.exports = Appointment;
