import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import { providersAPI, servicesAPI, bookingsAPI } from '../services/api';
import { ServiceProvider, Service } from '../types';
import { useLocation } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const location = useLocation();
  const [provider, setProvider] = useState<ServiceProvider | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [success, setSuccess] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);

  useEffect(() => {
    const providerId = location.state?.providerId;
    if (providerId) {
      fetchProvider(providerId);
    }
    getUserLocation();
  }, [location]);

  useEffect(() => {
    if (provider) {
      fetchServices(provider._id);
    }
  }, [provider]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: 'Current Location',
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation({
            lat: 40.7128,
            lng: -74.0060,
            address: 'New York, NY',
          });
        }
      );
    }
  };

  const fetchProvider = async (id: string) => {
    try {
      const response = await providersAPI.getById(id);
      setProvider(response.data);
    } catch (error) {
      console.error('Error fetching provider:', error);
    }
  };

  const fetchServices = async (providerId: string) => {
    try {
      const response = await servicesAPI.getByProvider(providerId);
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setOpen(true);
  };

  const handleConfirmBooking = async () => {
    if (!provider || !selectedService || !userLocation) return;

    try {
      await bookingsAPI.create({
        providerId: provider._id,
        service: {
          serviceId: selectedService._id,
        },
        appointmentDate,
        location: userLocation,
        notes,
        paymentMethod,
      });
      setSuccess(true);
      setOpen(false);
      setTimeout(() => {
        setSuccess(false);
        window.location.href = '/bookings';
      }, 2000);
    } catch (error: any) {
      console.error('Error creating booking:', error);
      alert(error.response?.data?.message || 'Booking failed');
    }
  };

  if (!provider) {
    return (
      <Container>
        <Typography variant="h5" sx={{ mt: 4 }}>
          Please select a provider from the home page
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Booking created successfully!
        </Alert>
      )}
      <Typography variant="h4" gutterBottom>
        {provider.businessName}
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        {provider.description}
      </Typography>

      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        Available Services
      </Typography>
      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{service.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {service.description}
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                  ${service.price}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Duration: {service.duration} minutes
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => handleBookService(service)}
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Book Service</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Appointment Date & Time"
            type="datetime-local"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
            margin="normal"
            InputLabelProps={{
              shrink: true,
            }}
            required
          />
          <TextField
            fullWidth
            label="Location Address"
            value={userLocation?.address || ''}
            margin="normal"
            disabled
          />
          <TextField
            fullWidth
            label="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            margin="normal"
            multiline
            rows={3}
          />
          <FormControl fullWidth margin="normal">
            <InputLabel>Payment Method</InputLabel>
            <Select
              value={paymentMethod}
              label="Payment Method"
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <MenuItem value="card">Card</MenuItem>
              <MenuItem value="cash">Cash</MenuItem>
              <MenuItem value="digital_wallet">Digital Wallet</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmBooking} variant="contained">
            Confirm Booking
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Dashboard;

