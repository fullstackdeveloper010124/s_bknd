"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const safetyRoutes_1 = __importDefault(require("./routes/safetyRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const customAuthRoutes_1 = __importDefault(require("./routes/customAuthRoutes"));
const volunteerRoutes_1 = __importDefault(require("./routes/volunteerRoutes"));
const logger_1 = require("./middleware/logger");
const db_1 = __importDefault(require("./config/db"));
// Load environment variables
dotenv_1.default.config();
// Connect to database
(0, db_1.default)();
const app = (0, express_1.default)();
const PORT = process.env.PORT || "3001";
// Middleware
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "blob:", "https:"],
            fontSrc: ["'self'", "https:", "data:"],
            objectSrc: ["'none'"],
            connectSrc: ["'self'"],
        },
    },
})); // Security headers with relaxed CSP for inline scripts
app.use((0, cors_1.default)()); // Enable CORS
app.use(express_1.default.json()); // Parse JSON bodies
app.use(logger_1.logger); // Request logging
// Routes
app.use('/api', safetyRoutes_1.default);
app.use('/api/volunteers', volunteerRoutes_1.default);
app.use('/api/auth', authRoutes_1.default);
app.use('/', customAuthRoutes_1.default);
app.get('/', (req, res) => {
    res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>School Safety System</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; background-color: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; }
        .links { margin-top: 30px; }
        .link-item { margin: 15px 0; padding: 15px; background: #ecf0f1; border-radius: 5px; }
        a { color: #3498db; text-decoration: none; font-weight: bold; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>School Safety System</h1>
        <p>Welcome to the School Safety System API. Please use the following links to access the login pages:</p>
        
        <div class="links">
          <div class="link-item">
            <h3>User Login</h3>
            <p>Endpoint: <a href="/login">/login</a></p>
            <p>Method: POST</p>
            <p>Use this endpoint for all user login requests.</p>
          </div>
          
          <div class="link-item">
            <h3>Admin Login</h3>
            <p>Endpoint: <a href="/admin">/admin</a></p>
            <p>Method: POST</p>
            <p>Use this endpoint specifically for administrator login requests.</p>
          </div>
        </div>
        
        <p><strong>Note:</strong> Both endpoints expect the same JSON payload with email and password fields.</p>
      </div>
    </body>
    </html>
  `);
});
// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
exports.default = app;
//# sourceMappingURL=server.js.map