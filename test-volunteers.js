const http = require('http');

// Test the volunteers endpoint
const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/volunteers',
  method: 'GET'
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

req.end();