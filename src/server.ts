import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import safetyRoutes from './routes/safetyRoutes';
import authRoutes from './routes/authRoutes';
import customAuthRoutes from './routes/customAuthRoutes';
import volunteerRoutes from './routes/volunteerRoutes';
import adminRoutes from './routes/adminRoutes';
import { logger } from './middleware/logger';
import connectDB from './config/db';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app: Application = express();
const PORT = process.env.PORT || "3001";

// Middleware
app.use(helmet({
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
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies
app.use(logger); // Request logging

// Routes
app.use('/api', safetyRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/login', customAuthRoutes);
app.use('/admin', customAuthRoutes);

app.get('/', (req: Request, res: Response) => {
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
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;