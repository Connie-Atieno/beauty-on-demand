const express = require('express');
const ServiceProvider = require('../models/ServiceProvider');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');
const { getDistance } = require('geolib');

const router = express.Router();

// Register as service provider
router.post('/register', auth, authorize('customer', 'provider'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.role !== 'provider' && user.role !== 'customer') {
      user.role = 'provider';
      await user.save();
    }

    // Check if provider already exists
    const existingProvider = await ServiceProvider.findOne({ userId: req.user._id });
    if (existingProvider) {
      return res.status(400).json({ message: 'Provider profile already exists' });
    }

    const {
      businessName,
      businessType,
      description,
      services,
      location,
      availability,
      images,
      isMobile,
      serviceRadius
    } = req.body;

    const provider = new ServiceProvider({
      userId: req.user._id,
      businessName,
      businessType,
      description,
      services,
      location: {
        type: 'Point',
        coordinates: [location.longitude || location.lng, location.latitude || location.lat],
        address: location.address,
        city: location.city,
        state: location.state,
        zipCode: location.zipCode
      },
      availability: availability || {},
      images: images || [],
      isMobile: isMobile || false,
      serviceRadius: serviceRadius || 10
    });

    await provider.save();
    await provider.populate('userId', 'name email phone');

    res.status(201).json(provider);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get nearby providers
router.get('/nearby', async (req, res) => {
  try {
    const { latitude, longitude, radius = 10, serviceType } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const query = {
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: radius * 1000 // Convert km to meters
        }
      },
      isActive: true
    };

    if (serviceType) {
      query['services.type'] = serviceType;
    }

    const providers = await ServiceProvider.find(query)
      .populate('userId', 'name email phone avatar')
      .limit(50);

    // Calculate distance for each provider
    const providersWithDistance = providers.map(provider => {
      const distance = getDistance(
        { latitude: parseFloat(latitude), longitude: parseFloat(longitude) },
        { latitude: provider.location.coordinates[1], longitude: provider.location.coordinates[0] }
      ) / 1000; // Convert to kilometers

      return {
        ...provider.toObject(),
        distance: parseFloat(distance.toFixed(2))
      };
    });

    res.json(providersWithDistance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get provider by ID
router.get('/:id', async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.params.id)
      .populate('userId', 'name email phone avatar');

    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    res.json(provider);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update provider profile
router.put('/:id', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    
    if (!provider || provider._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updates = req.body;
    if (updates.location) {
      updates.location = {
        type: 'Point',
        coordinates: [
          updates.location.longitude || updates.location.lng,
          updates.location.latitude || updates.location.lat
        ],
        address: updates.location.address,
        city: updates.location.city,
        state: updates.location.state,
        zipCode: updates.location.zipCode
      };
    }

    const updatedProvider = await ServiceProvider.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('userId', 'name email phone avatar');

    res.json(updatedProvider);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get my provider profile
router.get('/me/profile', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id })
      .populate('userId', 'name email phone avatar');

    if (!provider) {
      return res.status(404).json({ message: 'Provider profile not found' });
    }

    res.json(provider);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

