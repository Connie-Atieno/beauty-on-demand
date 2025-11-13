# Project Structure

## Beauty On-Demand Platform

```
beauty-on-demand/
│
├── server/                          # Backend (Node.js/Express)
│   ├── index.js                     # Server entry point
│   ├── models/                      # MongoDB models
│   │   ├── User.js                  # User model
│   │   ├── ServiceProvider.js       # Service provider model
│   │   └── Booking.js               # Booking model
│   ├── routes/                      # API routes
│   │   ├── auth.js                  # Authentication routes
│   │   ├── users.js                 # User routes
│   │   ├── providers.js             # Service provider routes
│   │   ├── services.js              # Service routes
│   │   └── bookings.js              # Booking routes
│   └── middleware/                  # Middleware
│       └── auth.js                  # Authentication middleware
│
├── client/                          # Frontend (React/TypeScript)
│   ├── public/                      # Public assets
│   │   └── index.html               # HTML template
│   ├── src/                         # Source code
│   │   ├── components/              # React components
│   │   │   ├── Navbar.tsx           # Navigation bar
│   │   │   └── PrivateRoute.tsx     # Protected route component
│   │   ├── context/                 # React context
│   │   │   └── AuthContext.tsx      # Authentication context
│   │   ├── pages/                   # Page components
│   │   │   ├── Home.tsx             # Home page
│   │   │   ├── Login.tsx            # Login page
│   │   │   ├── Register.tsx         # Registration page
│   │   │   ├── Dashboard.tsx        # Customer dashboard
│   │   │   ├── ProviderRegister.tsx # Provider registration
│   │   │   ├── ProviderDashboard.tsx# Provider dashboard
│   │   │   ├── Bookings.tsx         # Bookings list
│   │   │   └── BookingDetail.tsx    # Booking details
│   │   ├── services/                # API services
│   │   │   └── api.ts               # API client
│   │   ├── types/                   # TypeScript types
│   │   │   └── index.ts             # Type definitions
│   │   ├── App.tsx                  # Main app component
│   │   ├── index.tsx                # App entry point
│   │   └── index.css                # Global styles
│   ├── package.json                 # Client dependencies
│   └── tsconfig.json                # TypeScript config
│
├── package.json                     # Root package.json
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore file
├── README.md                        # Main documentation
├── SETUP.md                         # Setup instructions
├── QUICK_START.md                   # Quick start guide
└── PROJECT_STRUCTURE.md             # This file
```

## Key Features

### Backend (Server)
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time updates
- **JWT** - Authentication
- **Geolib** - Location calculations

### Frontend (Client)
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Material-UI** - UI components
- **React Router** - Navigation
- **Axios** - HTTP client
- **Socket.io-client** - Real-time updates

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Service Providers
- `POST /api/providers/register` - Register as provider
- `GET /api/providers/nearby` - Get nearby providers
- `GET /api/providers/:id` - Get provider details
- `PUT /api/providers/:id` - Update provider
- `GET /api/providers/me/profile` - Get my provider profile

### Services
- `GET /api/services/types` - Get service types
- `GET /api/services/provider/:providerId` - Get provider services
- `POST /api/services/provider/:providerId` - Add service
- `PUT /api/services/provider/:providerId/service/:serviceId` - Update service
- `DELETE /api/services/provider/:providerId/service/:serviceId` - Delete service

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/provider-bookings` - Get provider bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `POST /api/bookings/:id/review` - Add review

## Database Models

### User
- name, email, password, phone
- role (customer, provider, admin)
- location (GeoJSON Point)
- avatar

### ServiceProvider
- userId (reference to User)
- businessName, businessType
- services (array)
- location (GeoJSON Point)
- availability
- rating, totalReviews
- isMobile, serviceRadius

### Booking
- customerId (reference to User)
- providerId (reference to ServiceProvider)
- service (object)
- appointmentDate
- status (pending, confirmed, in_progress, completed, cancelled)
- location (GeoJSON Point)
- paymentStatus, paymentMethod
- rating, review

## Service Types
- nail_care 💅
- facial ✨
- makeup 💄
- haircut ✂️
- hair_color 🎨
- massage 💆
- waxing 🪶
- eyebrow 👁️
- other 🌟

## Getting Started

1. Install dependencies: `npm run install-all`
2. Configure environment: `cp .env.example .env`
3. Start MongoDB: `mongod`
4. Run application: `npm run dev`
5. Open browser: http://localhost:3000

## Next Steps

1. Customize styling
2. Add payment integration
3. Implement push notifications
4. Add advanced search filters
5. Deploy to production

