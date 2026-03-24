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

        const folder = path.basename(req.file.destination || 'gallery');
        const imagePath = `/uploads/${folder}/${req.file.filename}`;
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
        const relativeImagePath = image.imageUrl.replace(/^\/+/, '');
        const filePath = path.join(__dirname, '..', relativeImagePath);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        } else {
            const legacyPath = filePath.replace(`${path.sep}gallery${path.sep}`, `${path.sep}services${path.sep}`);
            if (fs.existsSync(legacyPath)) {
                fs.unlinkSync(legacyPath);
            }
        }

        await image.destroy();
        res.json({ message: 'Image removed from gallery' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
