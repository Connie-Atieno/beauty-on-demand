# Beauty On-Demand Platform 🎨💅

Welcome to the Beauty On-Demand platform - your Uber for beauty services!

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### 3. Start MongoDB
```bash
# Local MongoDB
mongod

# OR use MongoDB Atlas (cloud) - no local installation needed
```

### 4. Run the Application
```bash
npm run dev
```

This starts both:
- **Backend Server**: http://localhost:5000
- **Frontend Client**: http://localhost:3000

## 📋 What's Included

### ✅ Core Features
- ✅ User authentication (JWT)
- ✅ Location-based search for nearby providers
- ✅ Service provider registration
- ✅ Service booking system
- ✅ Real-time booking updates (Socket.io)
- ✅ Rating and review system
- ✅ Provider dashboard
- ✅ Customer dashboard

### ✅ Service Types
- 💅 Nail Care
- ✨ Facial
- 💄 Makeup
- ✂️ Haircut
- 🎨 Hair Color
- 💆 Massage
- 🪶 Waxing
- 👁️ Eyebrow
- 🌟 Other

### ✅ Technology Stack
**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- Socket.io
- JWT Authentication
- Geolib for location calculations

**Frontend:**
- React 18 with TypeScript
- Material-UI (MUI)
- React Router
- Axios for API calls
- Socket.io-client for real-time updates

## 📁 Project Structure

```
beauty-on-demand/
├── server/              # Backend (Node.js/Express)
├── client/              # Frontend (React/TypeScript)
├── package.json         # Root package.json
├── .env.example         # Environment variables template
└── README.md            # Full documentation
```

## 🎯 Getting Started Guide

### Step 1: Create an Account
1. Open http://localhost:3000
2. Click "Register"
3. Fill in your details
4. Choose role: **Customer** or **Service Provider**

### Step 2: Register as Provider (Optional)
1. After registration, if you selected "Service Provider"
2. Fill in business details
3. Add services with pricing
4. Set your location

### Step 3: Book a Service
1. Search for nearby providers
2. Filter by service type
3. Select a provider
4. Choose a service
5. Book an appointment

### Step 4: Manage Bookings
- **Customers**: View and manage your bookings
- **Providers**: Update booking status, view customer bookings

## 🔧 Configuration

### Environment Variables (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beauty-on-demand
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### MongoDB Setup
**Option 1: Local MongoDB**
```bash
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in .env

## 📚 Documentation

- **README.md** - Full documentation
- **SETUP.md** - Detailed setup instructions
- **QUICK_START.md** - Quick start guide
- **PROJECT_STRUCTURE.md** - Project structure details

## 🎨 Features

### For Customers
- 🔍 Search nearby beauty salons and stylists
- 📱 Filter by service type and distance
- ⭐ View provider ratings and reviews
- 📅 Book services with preferred date/time
- 📊 Track booking status in real-time
- 💬 Rate and review services

### For Service Providers
- 🏢 Create provider profile
- 💅 Add services with pricing
- 📍 Set location and service radius
- 📅 Manage bookings
- ⭐ Receive ratings and reviews
- 📊 View booking analytics

## 🚀 Next Steps

1. **Customize Styling**
   - Update theme in `client/src/App.tsx`
   - Modify Material-UI components

2. **Add Payment Integration**
   - Integrate Stripe or PayPal
   - Add payment processing

3. **Enhance Features**
   - Add push notifications
   - Implement in-app chat
   - Add calendar integration
   - Create admin dashboard

4. **Deploy to Production**
   - Deploy backend to Heroku/AWS
   - Deploy frontend to Netlify/Vercel
   - Use MongoDB Atlas for database

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MongoDB URI in .env
- Verify connection string

### Port Already in Use
- Change PORT in .env
- Kill process using the port

### Module Not Found
- Delete node_modules
- Run `npm install` again

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review code comments
3. Check MongoDB and Node.js documentation

## 🎉 Enjoy!

You're all set! Start building your beauty on-demand platform.

Happy coding! 💅✨

