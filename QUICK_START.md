# Quick Start Guide

Get up and running with Beauty On-Demand in 5 minutes!

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)

## Installation

1. **Install dependencies:**
```bash
npm run install-all
```

2. **Set up environment:**
```bash
cp .env.example .env
```

Edit `.env` with your MongoDB connection string.

3. **Start MongoDB** (if using local):
```bash
mongod
```

4. **Run the application:**
```bash
npm run dev
```

5. **Open your browser:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api/health

## First Steps

1. **Register as Customer:**
   - Click "Register"
   - Fill in your details
   - Select "Customer" role

2. **Register as Provider:**
   - Click "Register"
   - Fill in your details
   - Select "Service Provider" role
   - Complete provider profile
   - Add services

3. **Book a Service:**
   - Search for nearby providers
   - Select a provider
   - Choose a service
   - Book an appointment

## Features

✅ Location-based search
✅ Real-time booking updates
✅ Rating and review system
✅ Provider dashboard
✅ Customer dashboard
✅ Multiple service types

## Need Help?

Check the [SETUP.md](./SETUP.md) for detailed instructions.

