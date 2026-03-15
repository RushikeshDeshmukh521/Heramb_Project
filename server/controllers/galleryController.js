const Gallery = require('../models/gallery');
const path = require('path');
const fs = require('fs');

exports.getAllGalleryImages = async (req, res) => {
    try {
        const images = await Gallery.findAll({ order: [['createdAt', 'DESC']] });
        res.json(images);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.uploadGalleryImage = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'Please upload a picture' });

        const imagePath = `/uploads/gallery/${req.file.filename}`;
        const newImage = await Gallery.create({
            title: req.body.title || '',
            category: req.body.category || 'General',
            imageUrl: imagePath
        });

        res.status(201).json(newImage);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteGalleryImage = async (req, res) => {
    try {
        const image = await Gallery.findByPk(req.params.id);
        if (!image) return res.status(404).json({ message: 'Image not found' });

        // Delete physical file
        const filePath = path.join(__dirname, '..', image.imageUrl);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await image.destroy();
        res.json({ message: 'Image removed from gallery' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
