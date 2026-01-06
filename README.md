# School Safety System - Backend

This is the backend service for the School Safety System, built with Node.js, Express, and TypeScript.

## Features

- RESTful API for managing school safety incidents
- TypeScript for type safety
- Express.js for routing and middleware
- CORS support for cross-origin requests
- Helmet for security headers
- Environment variable configuration
- MongoDB integration
- JWT authentication

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (for database functionality)

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```
   cd "School Backend"
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file based on `.env.example`:
   ```
   cp .env.example .env
   ```
5. Modify the `.env` file with your configuration

## Development

To run the server in development mode with auto-reload:

```
npm run dev
```

The server will start on port 3001 by default (http://localhost:3001).

## Building for Production

To compile TypeScript to JavaScript:

```
npm run build
```

To start the production server:

```
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login with existing credentials
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Incidents
- `GET /api/incidents` - Get all incidents
- `GET /api/incidents/:id` - Get a specific incident by ID
- `POST /api/incidents` - Create a new incident

## Project Structure

```
src/
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/          # Data models
├── routes/          # API route definitions
├── utils/           # Utility functions
└── server.ts        # Main server file
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
DB_URL=mongodb://localhost:27017/school

# Authentication
JWT_SECRET=your_jwt_secret_here
```