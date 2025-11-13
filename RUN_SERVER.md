# Run Server - Quick Guide

## Start the Server

### Option 1: Run Server Only (Backend)
```powershell
cd C:\Users\Admin\beauty-on-demand
npm run server
```

This starts the backend server on **port 5000**.

### Option 2: Run Both Server and Client
```powershell
cd C:\Users\Admin\beauty-on-demand
npm run dev
```

This starts:
- **Backend Server**: http://localhost:5000
- **Frontend Client**: http://localhost:3000

### Option 3: Run Server with Node Directly
```powershell
cd C:\Users\Admin\beauty-on-demand
node server/index.js
```

## Open in Browser

### Backend API
- **Health Check**: http://localhost:5000/api/health
- **API Base URL**: http://localhost:5000/api

### Frontend (if running)
- **Frontend**: http://localhost:3000

## Verify Server is Running

### Check Health Endpoint
Open browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Beauty On-Demand API is running"
}
```

### Check Server Logs
The server should show:
```
MongoDB connected
Server running on port 5000
```

## Prerequisites

### 1. Install Dependencies
```powershell
npm install
```

### 2. Setup Environment
```powershell
# Create .env file (if not exists)
cp .env.example .env
```

### 3. Start MongoDB (if using local)
```powershell
mongod
```

Or use MongoDB Atlas (cloud) - update MONGODB_URI in .env

## Troubleshooting

### Port 5000 Already in Use
```powershell
# Change PORT in .env file
PORT=5001
```

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGODB_URI in .env
- Verify connection string

### Dependencies Not Installed
```powershell
npm install
```

### Server Won't Start
```powershell
# Check if Node.js is installed
node --version

# Check if dependencies are installed
Test-Path node_modules
```

## Server Endpoints

### API Endpoints
- `GET /api/health` - Health check
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `GET /api/providers/nearby` - Get nearby providers
- `POST /api/bookings` - Create booking
- And more...

## Next Steps

1. ✅ Server running on port 5000
2. ✅ Open http://localhost:5000/api/health in browser
3. 📱 Start client (optional): `cd client && npm start`
4. 🌐 Open http://localhost:3000 for frontend

## Quick Commands

```powershell
# Start server
npm run server

# Start both server and client
npm run dev

# Check server status
curl http://localhost:5000/api/health

# Open in browser
Start-Process "http://localhost:5000/api/health"
```

Happy coding! 🚀

