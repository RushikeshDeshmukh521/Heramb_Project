const sequelize = require('./config/db');
const User = require('./models/user');
const bcrypt = require('bcrypt');

async function checkAdmin() {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const admin = await User.findOne({ where: { role: 'admin' } });

        if (admin) {
            console.log('Admin user found:', admin.email);
        } else {
            console.log('No admin user found. Creating one...');
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await User.create({
                name: 'Admin',
                email: 'admin@harshsalon.com',
                password: hashedPassword,
                phone: '1234567890',
                role: 'admin'
            });
            console.log('Admin user created: admin@harshsalon.com / admin123');
        }
    } catch (error) {
        console.error('Error checking admin:', error);
    } finally {
        process.exit();
    }
}

checkAdmin();
