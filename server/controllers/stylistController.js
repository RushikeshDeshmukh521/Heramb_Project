const Stylist = require('../models/stylist');

exports.getAllStylists = async (req, res) => {
    try {
        const stylists = await Stylist.findAll();
        res.json(stylists);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stylists', error: error.message });
    }
};

exports.createStylist = async (req, res) => {
    try {
        const stylist = await Stylist.create(req.body);
        res.status(201).json(stylist);
    } catch (error) {
        res.status(500).json({ message: 'Error creating stylist', error: error.message });
    }
};
