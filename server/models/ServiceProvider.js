const mongoose = require('mongoose');

const serviceProviderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  businessName: {
    type: String,
    required: true,
    trim: true
  },
  businessType: {
    type: String,
    enum: ['salon', 'individual', 'spa', 'mobile'],
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  services: [{
    type: {
      type: String,
      enum: ['nail_care', 'facial', 'makeup', 'haircut', 'hair_color', 'massage', 'waxing', 'eyebrow', 'other'],
      required: true
    },
    name: {
      type: String,
      required: true
    },
    duration: {
      type: Number, // in minutes
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    description: String
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true // [longitude, latitude]
    },
    address: {
      type: String,
      required: true
    },
    city: String,
    state: String,
    zipCode: String
  },
  availability: {
    monday: { start: String, end: String, available: Boolean },
    tuesday: { start: String, end: String, available: Boolean },
    wednesday: { start: String, end: String, available: Boolean },
    thursday: { start: String, end: String, available: Boolean },
    friday: { start: String, end: String, available: Boolean },
    saturday: { start: String, end: String, available: Boolean },
    sunday: { start: String, end: String, available: Boolean }
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  images: [String],
  isMobile: {
    type: Boolean,
    default: false
  },
  serviceRadius: {
    type: Number, // in kilometers
    default: 10
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

serviceProviderSchema.index({ location: '2dsphere' });
serviceProviderSchema.index({ userId: 1 });

module.exports = mongoose.model('ServiceProvider', serviceProviderSchema);

