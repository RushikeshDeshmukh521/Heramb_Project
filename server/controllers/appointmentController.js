const Appointment = require('../models/appointment');
const { Op } = require('sequelize');

exports.bookAppointment = async (req, res) => {
    try {
        const { date, time, services, paymentMethod, totalAmount } = req.body;
        const userId = req.user.id;

        // Use first service's ID for the serviceId FK (if it's a DB service ID)
        const firstServiceId = services && services[0]?.id && !String(services[0].id).startsWith('product-')
            ? services[0].id
            : null;

        const appointment = await Appointment.create({
            date,
            time,
            userId,
            serviceId: firstServiceId,
            notes: JSON.stringify({ services, paymentMethod, totalAmount })
        });

        res.status(201).json({ message: 'Appointment booked successfully', appointment });
    } catch (error) {
        res.status(500).json({ message: 'Booking failed', error: error.message });
    }
};

exports.getUserAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            where: { userId: req.user.id },
            include: ['Service', 'Stylist'] // Assuming associations are correctly set
        });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments', error: error.message });
    }
};

exports.checkAvailability = async (req, res) => {
    try {
        const { date, stylistId } = req.query;
        const busySlots = await Appointment.findAll({
            where: { date, stylistId, status: { [Op.not]: 'Cancelled' } },
            attributes: ['time']
        });
        res.json(busySlots.map(s => s.time));
    } catch (error) {
        res.status(500).json({ message: 'Error checking availability', error: error.message });
    }
};
