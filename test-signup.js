const http = require('http');

// Test the signup endpoint with a sample request
const postData = JSON.stringify({
  fullName: 'Test User',
  email: 'test@example.com',
  phone: '1234567890',
  password: 'testpassword123',
  confirmPassword: 'testpassword123',
  role: 'visitor',
  agreeTerms: true
});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/auth/signup',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(`Body: ${data}`);
    try {
      const jsonData = JSON.parse(data);
      console.log(`Parsed JSON: ${JSON.stringify(jsonData, null, 2)}`);
    } catch (e) {
      console.log('Not JSON data');
    }
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();