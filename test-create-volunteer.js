const http = require('http');

// Test creating a new volunteer
const postData = JSON.stringify({
  name: 'Test Volunteer',
  email: 'test.volunteer.' + Date.now() + '@example.com',
  phone: '123-456-7890',
  role: 'Classroom Support',
  status: 'pending_approval',
  backgroundCheck: 'pending',
  backgroundCheckDate: null,
  hoursThisMonth: 0,
  totalHours: 0,
  joinDate: new Date(),
  lastVisit: null,
  schedule: 'Monday, Wednesday',
  emergencyContact: '123-456-7890',
  skills: ['Teaching', 'Communication'],
  isCheckedIn: false,
  checkInTime: null,
  currentAssignment: null
});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/volunteers',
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