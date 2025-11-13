# Beauty On-Demand Client

React TypeScript frontend for the Beauty On-Demand platform.

## Features

- 🔍 Search nearby beauty salons and stylists
- 📱 Real-time booking updates
- 💅 Multiple service types (nail care, facials, makeup, etc.)
- ⭐ Rating and review system
- 🎨 Material-UI components
- 🔐 JWT authentication

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Project Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── PrivateRoute.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── ProviderRegister.tsx
│   │   ├── ProviderDashboard.tsx
│   │   ├── Bookings.tsx
│   │   └── BookingDetail.tsx
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── package.json
└── tsconfig.json
```

## Dependencies

- React 18
- TypeScript
- Material-UI (MUI)
- React Router
- Axios
- Socket.io-client

## Environment Variables

Create a `.env` file in the client directory (optional):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## API Integration

The client communicates with the backend API through:
- REST API calls (Axios)
- WebSocket connections (Socket.io) for real-time updates

## Authentication

Authentication is handled using JWT tokens:
- Tokens are stored in localStorage
- Tokens are sent in Authorization header
- Protected routes require authentication

## Contributing

1. Follow TypeScript best practices
2. Use Material-UI components
3. Maintain consistent code style
4. Test all features before submitting

