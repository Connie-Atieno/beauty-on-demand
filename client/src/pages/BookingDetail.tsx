import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Chip,
  TextField,
  Rating,
  Alert,
} from '@mui/material';
import { bookingsAPI } from '../services/api';
import { Booking } from '../types';

const BookingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      fetchBooking();
    }
  }, [id]);

  const fetchBooking = async () => {
    try {
      const response = await bookingsAPI.getById(id!);
      setBooking(response.data);
      if (response.data.rating) {
        setRating(response.data.rating);
        setReview(response.data.review || '');
      }
    } catch (error) {
      console.error('Error fetching booking:', error);
    }
  };

  const handleCancel = async () => {
    if (!booking) return;
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingsAPI.cancel(booking._id);
        fetchBooking();
      } catch (error) {
        console.error('Error cancelling booking:', error);
      }
    }
  };

  const handleSubmitReview = async () => {
    if (!booking || !rating) return;

    try {
      await bookingsAPI.addReview(booking._id, rating, review);
      setSuccess(true);
      fetchBooking();
    } catch (error) {
      console.error('Error submitting review:', error);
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

  if (!booking) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Booking Details
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6">
            {typeof booking.providerId === 'object'
              ? booking.providerId.businessName
              : 'N/A'}
          </Typography>
        </Box>
        <Box sx={{ mb: 2 }}>
          <Typography variant="body1">
            <strong>Service:</strong> {booking.service.name}
          </Typography>
          <Typography variant="body1">
            <strong>Date:</strong> {new Date(booking.appointmentDate).toLocaleString()}
          </Typography>
          <Typography variant="body1">
            <strong>Price:</strong> ${booking.service.price}
          </Typography>
          <Typography variant="body1">
            <strong>Status:</strong>{' '}
            <Chip
              label={booking.status}
              color={getStatusColor(booking.status) as any}
              size="small"
            />
          </Typography>
          <Typography variant="body1">
            <strong>Location:</strong> {booking.location.address}
          </Typography>
          {booking.notes && (
            <Typography variant="body1">
              <strong>Notes:</strong> {booking.notes}
            </Typography>
          )}
        </Box>

        {(booking.status === 'pending' || booking.status === 'confirmed') && (
          <Button
            variant="outlined"
            color="error"
            onClick={handleCancel}
            sx={{ mt: 2 }}
          >
            Cancel Booking
          </Button>
        )}
      </Paper>

      {booking.status === 'completed' && !booking.rating && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Rate Your Experience
          </Typography>
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Review submitted successfully!
            </Alert>
          )}
          <Box sx={{ mb: 2 }}>
            <Typography component="legend">Rating</Typography>
            <Rating
              value={rating}
              onChange={(event, newValue) => {
                setRating(newValue || 0);
              }}
            />
          </Box>
          <TextField
            fullWidth
            label="Review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            multiline
            rows={4}
            sx={{ mb: 2 }}
          />
          <Button variant="contained" onClick={handleSubmitReview}>
            Submit Review
          </Button>
        </Paper>
      )}

      {booking.rating && (
        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Your Review
          </Typography>
          <Rating value={booking.rating} readOnly />
          {booking.review && (
            <Typography variant="body1" sx={{ mt: 1 }}>
              {booking.review}
            </Typography>
          )}
        </Paper>
      )}
    </Container>
  );
};

export default BookingDetail;

