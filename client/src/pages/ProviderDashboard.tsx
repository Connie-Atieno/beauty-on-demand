import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { providersAPI, bookingsAPI } from '../services/api';
import { Booking, ServiceProvider } from '../types';

const ProviderDashboard: React.FC = () => {
  const [provider, setProvider] = useState<ServiceProvider | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchProvider();
    fetchBookings();
  }, []);

  const fetchProvider = async () => {
    try {
      const response = await providersAPI.getMyProfile();
      setProvider(response.data);
    } catch (error) {
      console.error('Error fetching provider:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await bookingsAPI.getProviderBookings();
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleStatusUpdate = (booking: Booking) => {
    setSelectedBooking(booking);
    setStatus(booking.status);
    setOpen(true);
  };

  const handleConfirmStatus = async () => {
    if (!selectedBooking) return;

    try {
      await bookingsAPI.updateStatus(selectedBooking._id, status);
      setOpen(false);
      fetchBookings();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'confirmed':
        return 'info';
      case 'in_progress':
        return 'primary';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Provider Dashboard
      </Typography>

      {provider && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5">{provider.businessName}</Typography>
          <Typography variant="body1" color="text.secondary">
            {provider.description}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Rating: {provider.rating.toFixed(1)} ({provider.totalReviews} reviews)
          </Typography>
        </Paper>
      )}

      <Typography variant="h5" sx={{ mb: 2 }}>
        Bookings
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell>Service</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking._id}>
                <TableCell>{booking.customerId.name}</TableCell>
                <TableCell>{booking.service.name}</TableCell>
                <TableCell>
                  {new Date(booking.appointmentDate).toLocaleString()}
                </TableCell>
                <TableCell>
                  <Chip
                    label={booking.status}
                    color={getStatusColor(booking.status) as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>${booking.service.price}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    onClick={() => handleStatusUpdate(booking)}
                  >
                    Update Status
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Update Booking Status</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Status</InputLabel>
            <Select value={status} label="Status" onChange={(e) => setStatus(e.target.value)}>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="confirmed">Confirmed</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmStatus} variant="contained">
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProviderDashboard;

