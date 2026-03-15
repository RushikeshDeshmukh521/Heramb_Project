const mysql = require('mysql2/promise');
require('dotenv').config();

const passwords = [process.env.DB_PASS, '', 'root', 'password', '123456', 'admin', '1234'];
const user = process.env.DB_USER || 'root';
const host = process.env.DB_HOST || 'localhost';

async function testConnection() {
    console.log('Testing database connections...');

    for (const pass of passwords) {
        try {
            console.log(`Trying user: '${user}' with password: '${pass}'`);
            const connection = await mysql.createConnection({
                host: host,
                user: user,
                password: pass,
            });

            console.log('✅ Connection successful!');

            // Create Database
            await connection.query(`CREATE DATABASE IF NOT EXISTS harsh_salon`);
            console.log('✅ Database `harsh_salon` ensured.');

            console.log(`\nIMPORTANT: Please update your .env file with: DB_PASS=${pass}`);

            await connection.end();
            process.exit(0);
        } catch (err) {
            if (err.code === 'ER_ACCESS_DENIED_ERROR') {
                // Continue
            } else {
                console.error('Other error:', err.message);
            }
        }
    }

    console.error('❌ Could not connect with any common password.');
    process.exit(1);
}

testConnection();
