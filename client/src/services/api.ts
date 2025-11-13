import axios from 'axios';

// API base URL
// In development, proxy from package.json handles routing to backend
// In production, use REACT_APP_API_URL environment variable or default
const API_URL = process.env.REACT_APP_API_URL || '/api';

axios.defaults.baseURL = API_URL;

// Set default headers
axios.defaults.headers.common['Content-Type'] = 'application/json';

export const authAPI = {
  login: (email: string, password: string) =>
    axios.post('/auth/login', { email, password }),
  register: (data: any) =>
    axios.post('/auth/register', data),
  getMe: () =>
    axios.get('/auth/me'),
};

export const providersAPI = {
  getNearby: (latitude: number, longitude: number, radius: number = 10, serviceType?: string) =>
    axios.get('/providers/nearby', {
      params: { latitude, longitude, radius, serviceType },
    }),
  getById: (id: string) =>
    axios.get(`/providers/${id}`),
  register: (data: any) =>
    axios.post('/providers/register', data),
  getMyProfile: () =>
    axios.get('/providers/me/profile'),
  update: (id: string, data: any) =>
    axios.put(`/providers/${id}`, data),
};

export const servicesAPI = {
  getTypes: () =>
    axios.get('/services/types'),
  getByProvider: (providerId: string) =>
    axios.get(`/services/provider/${providerId}`),
  add: (providerId: string, data: any) =>
    axios.post(`/services/provider/${providerId}`, data),
  update: (providerId: string, serviceId: string, data: any) =>
    axios.put(`/services/provider/${providerId}/service/${serviceId}`, data),
  delete: (providerId: string, serviceId: string) =>
    axios.delete(`/services/provider/${providerId}/service/${serviceId}`),
};

export const bookingsAPI = {
  create: (data: any) =>
    axios.post('/bookings', data),
  getMyBookings: () =>
    axios.get('/bookings/my-bookings'),
  getProviderBookings: () =>
    axios.get('/bookings/provider-bookings'),
  getById: (id: string) =>
    axios.get(`/bookings/${id}`),
  updateStatus: (id: string, status: string) =>
    axios.put(`/bookings/${id}/status`, { status }),
  cancel: (id: string) =>
    axios.put(`/bookings/${id}/cancel`),
  addReview: (id: string, rating: number, review: string) =>
    axios.post(`/bookings/${id}/review`, { rating, review }),
};

