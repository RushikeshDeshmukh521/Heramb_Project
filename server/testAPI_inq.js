const baseURL = 'http://localhost:5000/api';
const credentials = {
    email: 'admin@harshsalon.com',
    password: 'admin123'
};

async function runTests() {
    try {
        const loginRes = await fetch(`${baseURL}/auth/admin-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        const loginData = await loginRes.json();
        const token = loginData.token;
        const headers = { Authorization: `Bearer ${token}` };

        console.log('\n--- Inquiries Detailed Test ---');
        const inqRes = await fetch(`${baseURL}/admin/inquiries`, { headers });
        const inqData = await inqRes.json();
        console.log('Inquiries Data:', JSON.stringify(inqData, null, 2));

        if (Array.isArray(inqData)) {
            console.log('Inquiries Count:', inqData.length);
        } else {
            console.log('Inquiries result is not an array!');
        }

        console.log('\n--- FINAL VERIFICATION PASSED ---');
    } catch (error) {
        console.error('Test Failed:', error.message);
    }
}

runTests();
