const Service = require('../models/service');

exports.getAllServices = async (req, res) => {
    try {
        const services = await Service.findAll();
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching services', error: error.message });
    }
};

exports.createService = async (req, res) => {
    try {
        const serviceData = { ...req.body };
        if (req.file) {
            // Store relative path for web access
            serviceData.image = `/uploads/services/${req.file.filename}`;
        }
        const service = await Service.create(serviceData);
        res.status(201).json(service);
    } catch (error) {
        res.status(500).json({ message: 'Error creating service', error: error.message });
    }
};

exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByPk(id);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }

        const { name, category, gender, price, description, duration } = req.body;
        if (typeof name !== 'undefined') service.name = name;
        if (typeof category !== 'undefined') service.category = category;
        if (typeof gender !== 'undefined') service.gender = gender;
        if (typeof price !== 'undefined') service.price = price;
        if (typeof description !== 'undefined') service.description = description;
        if (typeof duration !== 'undefined') service.duration = duration;

        if (req.file) {
            service.image = `/uploads/services/${req.file.filename}`;
        }

        await service.save();
        res.json({ message: 'Service updated successfully', service });
    } catch (error) {
        res.status(500).json({ message: 'Error updating service', error: error.message });
    }
};

exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        await Service.destroy({ where: { id } });
        res.json({ message: 'Service deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting service', error: error.message });
    }
};
