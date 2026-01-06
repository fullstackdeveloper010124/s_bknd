"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const adminAuthController_1 = require("../controllers/adminAuthController");
const router = express_1.default.Router();
// Landing page for general login
router.get("/login", (req, res) => {
    res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>User Login</title>
      <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:;">
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; background-color: #f5f5f5; }
        .container { max-width: 500px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box; }
        button { background-color: #3498db; color: white; padding: 12px 20px; border: none; border-radius: 5px; cursor: pointer; width: 100%; font-size: 16px; }
        button:hover { background-color: #2980b9; }
        .note { background-color: #e8f4f8; padding: 15px; border-radius: 5px; margin-top: 20px; }
        .result { margin-top: 20px; padding: 15px; border-radius: 5px; }
        .success { background-color: #d4edda; color: #155724; }
        .error { background-color: #f8d7da; color: #721c24; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>User Login</h1>
        <form id="loginForm">
          <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
          </div>
          <div class="form-group">
            <label for="password">Password:</label>
            <input type="password" id="password" name="password" required>
          </div>
          <button type="submit">Login</button>
        </form>
        <div id="result"></div>
        <div class="note">
          <p><strong>API Endpoint:</strong> POST /login</p>
          <p>This page demonstrates the login form. For API access, send a POST request to <code>/login</code> with JSON data.</p>
        </div>
        <script>
          document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const resultDiv = document.getElementById('result');
            
            fetch('/login', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
              if (data.token) {
                resultDiv.innerHTML = '<div class="result success">Login successful! Token: ' + data.token.substring(0, 30) + '...</div>';
              } else {
                resultDiv.innerHTML = '<div class="result error">Login failed: ' + data.message + '</div>';
              }
            })
            .catch(error => {
              resultDiv.innerHTML = '<div class="result error">Error: ' + error.message + '</div>';
            });
          });
        </script>
      </div>
    </body>
    </html>
  `);
});
// Custom login route for all users at /login
router.post("/login", authController_1.loginUser);
// Landing page for admin login
router.get("/admin", (req, res) => {
    res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Admin Login</title>
      <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:;">
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; background-color: #f5f5f5; }
        .container { max-width: 500px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box; }
        button { background-color: #e74c3c; color: white; padding: 12px 20px; border: none; border-radius: 5px; cursor: pointer; width: 100%; font-size: 16px; }
        button:hover { background-color: #c0392b; }
        .note { background-color: #f8e8e8; padding: 15px; border-radius: 5px; margin-top: 20px; }
        .result { margin-top: 20px; padding: 15px; border-radius: 5px; }
        .success { background-color: #d4edda; color: #155724; }
        .error { background-color: #f8d7da; color: #721c24; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Admin Login</h1>
        <form id="adminLoginForm">
          <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
          </div>
          <div class="form-group">
            <label for="password">Password:</label>
            <input type="password" id="password" name="password" required>
          </div>
          <button type="submit">Login</button>
        </form>
        <div id="result"></div>
        <div class="note">
          <p><strong>API Endpoint:</strong> POST /admin</p>
          <p>This page demonstrates the admin login form. For API access, send a POST request to <code>/admin</code> with JSON data.</p>
          <p><strong>Note:</strong> Only users with 'teacher' or 'admin' roles can access this endpoint.</p>
        </div>
        <script>
          document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const resultDiv = document.getElementById('result');
            
            fetch('/admin', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
              if (data.token) {
                resultDiv.innerHTML = '<div class="result success">Admin login successful! Token: ' + data.token.substring(0, 30) + '...</div>';
              } else {
                resultDiv.innerHTML = '<div class="result error">Admin login failed: ' + data.message + '</div>';
              }
            })
            .catch(error => {
              resultDiv.innerHTML = '<div class="result error">Error: ' + error.message + '</div>';
            });
          });
        </script>
      </div>
    </body>
    </html>
  `);
});
// Admin login route at /admin
router.post("/admin", adminAuthController_1.loginAdmin);
// Handle trailing slash for admin route
router.get("/admin/", (req, res) => {
    res.redirect('/admin');
});
router.post("/admin/", adminAuthController_1.loginAdmin);
exports.default = router;
//# sourceMappingURL=customAuthRoutes.js.map