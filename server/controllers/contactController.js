const ContactMessage = require('../models/contact_message');
const nodemailer = require('nodemailer');

exports.sendMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newMessage = await ContactMessage.create({ name, email, message });
        res.status(201).json({ message: 'Message sent successfully', id: newMessage.id });
    } catch (error) {
        res.status(500).json({ message: 'Error sending message', error: error.message });
    }
};

exports.getAllMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.findAll();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching messages', error: error.message });
    }
};

// Admin Reply logic (Automatic Nodemailer trigger)
exports.replyToMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { replyText } = req.body;
        const message = await ContactMessage.findByPk(id);

        if (!message) return res.status(404).json({ message: 'Message not found' });

        // Send Email Simulation (using Nodemailer)
        // In a real app, configure transport with valid credentials
        /*
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
        });
        
        await transporter.sendMail({
          from: 'Harsh Salon <no-reply@harshsalon.com>',
          to: message.email,
          subject: 'Reply to your query - Harsh Salon',
          text: replyText
        });
        */

        await message.update({ reply_status: true });
        res.json({ message: 'Reply sent successfully (Email Simulated)' });
    } catch (error) {
        res.status(500).json({ message: 'Error replying', error: error.message });
    }
};
