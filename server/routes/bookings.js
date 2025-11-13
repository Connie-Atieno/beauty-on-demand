const express = require('express');
const Booking = require('../models/Booking');
const ServiceProvider = require('../models/ServiceProvider');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { providerId, service, appointmentDate, location, notes, paymentMethod } = req.body;

    const provider = await ServiceProvider.findById(providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    const selectedService = provider.services.find(s => s._id.toString() === service.serviceId);
    if (!selectedService) {
      return res.status(404).json({ message: 'Service not found' });
    }

    const booking = new Booking({
      customerId: req.user._id,
      providerId,
      service: {
        type: selectedService.type,
        name: selectedService.name,
        duration: selectedService.duration,
        price: selectedService.price
      },
      appointmentDate: new Date(appointmentDate),
      location: {
        type: 'Point',
        coordinates: [location.longitude || location.lng, location.latitude || location.lat],
        address: location.address
      },
      notes: notes || '',
      paymentMethod: paymentMethod || 'card'
    });

    await booking.save();
    await booking.populate('customerId', 'name email phone');
    await booking.populate('providerId');

    // Emit real-time update
    const io = req.app.locals.io;
    if (io) {
      io.to(providerId.toString()).emit('new-booking', booking);
    }

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.user._id })
      .populate('providerId')
      .sort({ appointmentDate: -1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get provider bookings
router.get('/provider-bookings', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    if (!provider) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    const bookings = await Booking.find({ providerId: provider._id })
      .populate('customerId', 'name email phone avatar')
      .sort({ appointmentDate: -1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customerId', 'name email phone avatar')
      .populate('providerId');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user has access to this booking
    if (booking.customerId._id.toString() !== req.user._id.toString()) {
      const provider = await ServiceProvider.findOne({ userId: req.user._id });
      if (!provider || provider._id.toString() !== booking.providerId._id.toString()) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    const isProvider = provider && provider._id.toString() === booking.providerId.toString();
    const isCustomer = booking.customerId.toString() === req.user._id.toString();

    if (!isProvider && !isCustomer) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Only provider can set to in_progress or completed
    if ((status === 'in_progress' || status === 'completed') && !isProvider) {
      return res.status(403).json({ message: 'Only provider can update to this status' });
    }

    booking.status = status;
    booking.updatedAt = new Date();
    await booking.save();

    await booking.populate('customerId', 'name email phone');
    await booking.populate('providerId');

    // Emit real-time update
    const io = req.app.locals.io;
    if (io) {
      io.to(booking._id.toString()).emit('booking-status-update', {
        bookingId: booking._id.toString(),
        status: booking.status,
        booking
      });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    const isProvider = provider && provider._id.toString() === booking.providerId.toString();
    const isCustomer = booking.customerId.toString() === req.user._id.toString();

    if (!isProvider && !isCustomer) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (booking.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel completed booking' });
    }

    booking.status = 'cancelled';
    booking.updatedAt = new Date();
    await booking.save();

    // Emit real-time update
    const io = req.app.locals.io;
    if (io) {
      io.to(booking._id.toString()).emit('booking-status-update', {
        bookingId: booking._id.toString(),
        status: booking.status,
        booking
      });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add review and rating
router.post('/:id/review', auth, async (req, res) => {
  try {
    const { rating, review } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    booking.rating = rating;
    booking.review = review;
    await booking.save();

    // Update provider rating
    const provider = await ServiceProvider.findById(booking.providerId);
    const allBookings = await Booking.find({
      providerId: booking.providerId,
      rating: { $exists: true, $ne: null }
    });

    const totalRating = allBookings.reduce((sum, b) => sum + b.rating, 0);
    provider.rating = totalRating / allBookings.length;
    provider.totalReviews = allBookings.length;
    await provider.save();

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

