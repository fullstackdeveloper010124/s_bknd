const http = require('http');

// Test the admin dashboard endpoint
console.log('Testing admin dashboard endpoint...');

const dashboardOptions = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/admin/dashboard',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer dummy-token' // This is just for testing - in real usage, a valid token would be required
  }
};

const dashboardReq = http.request(dashboardOptions, (res) => {
  console.log(`Dashboard Status: ${res.statusCode}`);
  console.log(`Dashboard Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(`Dashboard Body: ${data}`);
    try {
      const jsonData = JSON.parse(data);
      console.log(`Dashboard Parsed JSON: ${JSON.stringify(jsonData, null, 2)}`);
    } catch (e) {
      console.log('Dashboard Response is not JSON');
    }
    
    // Now test notifications endpoint
    console.log('\nTesting admin notifications endpoint...');
    testNotifications();
  });
});

dashboardReq.on('error', (e) => {
  console.error(`Dashboard request error: ${e.message}`);
});

dashboardReq.end();

function testNotifications() {
  const notificationsOptions = {
    hostname: 'localhost',
    port: 3001,
    path: '/api/admin/notifications',
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer dummy-token'
    }
  };

  const notificationsReq = http.request(notificationsOptions, (res) => {
    console.log(`Notifications Status: ${res.statusCode}`);
    console.log(`Notifications Headers: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log(`Notifications Body: ${data}`);
      try {
        const jsonData = JSON.parse(data);
        console.log(`Notifications Parsed JSON: ${JSON.stringify(jsonData, null, 2)}`);
      } catch (e) {
        console.log('Notifications Response is not JSON');
      }
      
      // Now test unread notifications count endpoint
      console.log('\nTesting admin unread notifications count endpoint...');
      testUnreadCount();
    });
  });

  notificationsReq.on('error', (e) => {
    console.error(`Notifications request error: ${e.message}`);
  });

  notificationsReq.end();
}

function testUnreadCount() {
  const unreadOptions = {
    hostname: 'localhost',
    port: 3001,
    path: '/api/admin/notifications/unread',
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer dummy-token'
    }
  };

  const unreadReq = http.request(unreadOptions, (res) => {
    console.log(`Unread Count Status: ${res.statusCode}`);
    console.log(`Unread Count Headers: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log(`Unread Count Body: ${data}`);
      try {
        const jsonData = JSON.parse(data);
        console.log(`Unread Count Parsed JSON: ${JSON.stringify(jsonData, null, 2)}`);
      } catch (e) {
        console.log('Unread Count Response is not JSON');
      }
      
      console.log('\nAll tests completed successfully!');
    });
  });

  unreadReq.on('error', (e) => {
    console.error(`Unread Count request error: ${e.message}`);
  });

  unreadReq.end();
}