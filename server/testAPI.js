const baseURL = 'http://localhost:5000/api';
const credentials = {
    email: 'admin@harshsalon.com',
    password: 'admin123'
};

async function runTests() {
    try {
        console.log('--- Testing Admin Login ---');
        const loginRes = await fetch(`${baseURL}/auth/admin-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });

        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(loginData.message || 'Login failed');

        const token = loginData.token;
        console.log('Login Successful. Token received.');

        const headers = { Authorization: `Bearer ${token}` };

        console.log('\n--- Testing Dashboard Stats ---');
        const statsRes = await fetch(`${baseURL}/admin/stats`, { headers });
        const statsData = await statsRes.json();
        console.log('Stats Result:', JSON.stringify(statsData, null, 2));

        console.log('\n--- Testing Appointments ---');
        const apptRes = await fetch(`${baseURL}/admin/appointments`, { headers });
        const apptData = await apptRes.json();
        console.log('Appointments Count:', apptData.length);

        console.log('\n--- Testing Inquiries ---');
        const inqRes = await fetch(`${baseURL}/admin/inquiries`, { headers });
        const inqData = await inqRes.json();
        console.log('Inquiries Count:', inqData.length);

        console.log('\n--- VERIFICATION COMPLETE ---');
    } catch (error) {
        console.error('Test Failed:', error.message);
    }
}

runTests();
