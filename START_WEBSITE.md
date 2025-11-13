# Start the Beauty On-Demand Website

## Quick Start Guide

### Step 1: Install Dependencies (If Not Already Installed)

```powershell
cd C:\Users\Admin\beauty-on-demand

# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

Or install all at once:
```powershell
npm run install-all
```

### Step 2: Setup Environment Variables

```powershell
# Copy .env.example to .env (if not already done)
cp .env.example .env

# Edit .env file with your MongoDB connection string
# For local MongoDB: mongodb://localhost:27017/beauty-on-demand
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/beauty-on-demand
```

### Step 3: Start MongoDB (If Using Local MongoDB)

```powershell
# Start MongoDB (if installed locally)
mongod
```

Or use MongoDB Atlas (cloud) - no local installation needed.

### Step 4: Start the Application

```powershell
# Start both server and client
npm run dev
```

This will start:
- **Backend Server**: http://localhost:5000
- **Frontend Client**: http://localhost:3000

### Step 5: Open in Browser

The application will automatically open in your browser at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/health

## Alternative: Start Server and Client Separately

### Start Server Only
```powershell
npm run server
```

### Start Client Only (in a new terminal)
```powershell
cd client
npm start
```

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:
- Change PORT in .env file
- Or kill the process using the port

### MongoDB Connection Error
- Make sure MongoDB is running (if using local)
- Check MongoDB URI in .env file
- Verify connection string is correct

### Dependencies Not Installed
```powershell
npm run install-all
```

### Module Not Found
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force client\node_modules
npm run install-all
```

## First Time Setup

1. **Install Dependencies**
   ```powershell
   npm run install-all
   ```

2. **Create .env File**
   ```powershell
   cp .env.example .env
   ```

3. **Configure MongoDB**
   - Local: Start MongoDB with `mongod`
   - Cloud: Update MONGODB_URI in .env with your Atlas connection string

4. **Start Application**
   ```powershell
   npm run dev
   ```

5. **Open Browser**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000/api/health

## What You'll See

When you open http://localhost:3000:
- Home page with beauty services
- Login/Register buttons
- Search for nearby providers
- Book services
- View bookings

## Features Available

- ✅ User registration and login
- ✅ Provider registration
- ✅ Location-based search
- ✅ Service booking
- ✅ Booking management
- ✅ Provider dashboard
- ✅ Customer dashboard
- ✅ Rating and reviews

## Next Steps

1. Register as a customer or provider
2. Add services (if provider)
3. Search for nearby providers
4. Book a service
5. Manage bookings

Happy coding! 🚀

