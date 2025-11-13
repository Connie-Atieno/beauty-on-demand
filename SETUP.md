# Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **MongoDB**
   - Download and install from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Or use MongoDB Atlas (cloud): [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Verify installation: `mongod --version`

3. **Git** (optional)
   - For version control

## Installation Steps

### 1. Install Dependencies

#### Server Dependencies
```bash
cd beauty-on-demand
npm install
```

#### Client Dependencies
```bash
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

### 2. Configure Environment Variables

1. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

2. Edit `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beauty-on-demand
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**For MongoDB Atlas (cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/beauty-on-demand?retryWrites=true&w=majority
```

### 3. Start MongoDB

#### Local MongoDB:
```bash
# On Windows
mongod

# On macOS/Linux
sudo mongod
```

#### MongoDB Atlas:
No local installation needed, just use the connection string in `.env`

### 4. Run the Application

#### Development Mode (runs both server and client):
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend client on `http://localhost:3000`

#### Or run separately:

**Server only:**
```bash
npm run server
```

**Client only:**
```bash
npm run client
```

### 5. Access the Application

Open your browser and navigate to:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health

## Testing the Setup

1. **Test Backend:**
   - Visit: http://localhost:5000/api/health
   - Should return: `{ "status": "OK", "message": "Beauty On-Demand API is running" }`

2. **Test Frontend:**
   - Visit: http://localhost:3000
   - Should see the home page

3. **Create an Account:**
   - Click "Register"
   - Fill in the form
   - Choose role: Customer or Service Provider

4. **Register as Provider:**
   - After registration, if you selected "Service Provider", you'll be redirected to provider registration
   - Fill in business details and add services
   - Submit to create your provider profile

## Common Issues

### MongoDB Connection Error
- **Issue:** `MongoDB connection error`
- **Solution:** 
  - Make sure MongoDB is running (local) or connection string is correct (Atlas)
  - Check if the port is correct (default: 27017)
  - Verify MongoDB URI in `.env` file

### Port Already in Use
- **Issue:** `Port 5000 already in use` or `Port 3000 already in use`
- **Solution:**
  - Change PORT in `.env` file
  - Or kill the process using the port:
    - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`
    - macOS/Linux: `lsof -ti:5000 | xargs kill -9`

### Module Not Found
- **Issue:** `Cannot find module 'xyz'`
- **Solution:**
  - Delete `node_modules` folder
  - Delete `package-lock.json`
  - Run `npm install` again

### CORS Error
- **Issue:** CORS policy error in browser
- **Solution:**
  - Make sure backend is running on port 5000
  - Check if `proxy` is set in `client/package.json`
  - Verify CORS settings in `server/index.js`

## Next Steps

1. **Create Test Data:**
   - Register as a customer
   - Register as a service provider
   - Add services to your provider profile
   - Create a booking

2. **Explore Features:**
   - Search for nearby providers
   - Filter by service type
   - Book a service
   - Update booking status (provider)
   - Rate and review services

3. **Customize:**
   - Update styling in `client/src/App.tsx`
   - Modify API endpoints in `server/routes/`
   - Add new features as needed

## Production Deployment

1. **Build Client:**
```bash
cd client
npm run build
```

2. **Set Environment Variables:**
   - Set `NODE_ENV=production`
   - Use strong `JWT_SECRET`
   - Use production MongoDB URI

3. **Deploy:**
   - Backend: Deploy to Heroku, AWS, or similar
   - Frontend: Deploy to Netlify, Vercel, or similar
   - Database: Use MongoDB Atlas for production

## Support

For issues or questions:
1. Check the README.md file
2. Review the code comments
3. Check MongoDB and Node.js documentation

