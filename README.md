# Beauty On-Demand 🎨💅

An on-demand beauty services platform - Uber for beauty salons and stylists. Connect with nearby beauty professionals for nail care, facials, makeup, haircuts, and more.

## Features

- 🎯 **Location-based Search**: Find nearby beauty salons and stylists
- 📱 **Real-time Booking**: Book services instantly with real-time status updates
- 💅 **Multiple Services**: Nail care, facials, makeup, haircuts, and more
- 🏠 **Mobile & Fixed Locations**: Support for both mobile and salon-based providers
- ⭐ **Rating System**: Rate and review service providers
- 🔐 **Secure Authentication**: JWT-based authentication
- 📊 **Provider Dashboard**: Manage services, bookings, and availability
- 💳 **Payment Integration Ready**: Placeholder for payment processing

## Tech Stack

### Backend
- Node.js & Express
- MongoDB with Mongoose
- Socket.io for real-time updates
- JWT for authentication
- Geolib for location calculations

### Frontend
- React with TypeScript
- Material-UI for components
- React Router for navigation
- Socket.io-client for real-time updates
- Google Maps API for location services

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd beauty-on-demand
```

2. Install server dependencies:
```bash
npm install
```

3. Install client dependencies:
```bash
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

4. Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beauty-on-demand
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

5. Start MongoDB (if running locally):
```bash
mongod
```

6. Run the application:
```bash
npm run dev
```

This will start both the server (port 5000) and client (port 3000).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Service Providers
- `POST /api/providers/register` - Register as a service provider
- `GET /api/providers/nearby` - Get nearby providers
- `GET /api/providers/:id` - Get provider details
- `PUT /api/providers/:id` - Update provider profile

### Services
- `GET /api/services/types` - Get all service types
- `GET /api/services/provider/:providerId` - Get services by provider
- `POST /api/services/provider/:providerId` - Add service
- `PUT /api/services/provider/:providerId/service/:serviceId` - Update service
- `DELETE /api/services/provider/:providerId/service/:serviceId` - Delete service

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/my-bookings` - Get user bookings
- `GET /api/bookings/provider-bookings` - Get provider bookings
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `POST /api/bookings/:id/review` - Add review and rating

## Project Structure

```
beauty-on-demand/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── ServiceProvider.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── providers.js
│   │   ├── services.js
│   │   └── bookings.js
│   ├── middleware/
│   │   └── auth.js
│   └── index.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.js
│   └── package.json
├── package.json
└── README.md
```

## Features in Detail

### For Customers
- Browse nearby beauty salons and stylists
- Filter by service type and distance
- View provider profiles, services, and ratings
- Book services with preferred date and time
- Track booking status in real-time
- Rate and review services

### For Service Providers
- Create provider profile with services and pricing
- Set availability schedule
- Manage bookings and update status
- Receive real-time booking notifications
- View customer reviews and ratings
- Support for both fixed location and mobile services

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Push notifications
- In-app chat between customers and providers
- Advanced search filters (price range, ratings, availability)
- Calendar integration
- Multi-language support
- Admin dashboard
- Analytics and reporting

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
