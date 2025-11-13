const express = require('express');
const ServiceProvider = require('../models/ServiceProvider');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all service types
router.get('/types', (req, res) => {
  const serviceTypes = [
    { value: 'nail_care', label: 'Nail Care', icon: '💅' },
    { value: 'facial', label: 'Facial', icon: '✨' },
    { value: 'makeup', label: 'Makeup', icon: '💄' },
    { value: 'haircut', label: 'Haircut', icon: '✂️' },
    { value: 'hair_color', label: 'Hair Color', icon: '🎨' },
    { value: 'massage', label: 'Massage', icon: '💆' },
    { value: 'waxing', label: 'Waxing', icon: '🪶' },
    { value: 'eyebrow', label: 'Eyebrow', icon: '👁️' },
    { value: 'other', label: 'Other', icon: '🌟' }
  ];
  res.json(serviceTypes);
});

// Get services by provider
router.get('/provider/:providerId', async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.params.providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }
    res.json(provider.services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add service to provider
router.post('/provider/:providerId', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    
    if (!provider || provider._id.toString() !== req.params.providerId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { type, name, duration, price, description } = req.body;

    provider.services.push({
      type,
      name,
      duration,
      price,
      description
    });

    await provider.save();
    res.json(provider.services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update service
router.put('/provider/:providerId/service/:serviceId', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    
    if (!provider || provider._id.toString() !== req.params.providerId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const service = provider.services.id(req.params.serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    Object.assign(service, req.body);
    await provider.save();

    res.json(provider.services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete service
router.delete('/provider/:providerId/service/:serviceId', auth, async (req, res) => {
  try {
    const provider = await ServiceProvider.findOne({ userId: req.user._id });
    
    if (!provider || provider._id.toString() !== req.params.providerId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    provider.services.id(req.params.serviceId).remove();
    await provider.save();

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

