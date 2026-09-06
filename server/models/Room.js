import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  title: {
    uz: { type: String, required: true },
    ru: { type: String, required: true },
    en: { type: String, required: true },
  },
  description: {
    uz: { type: String, required: true },
    ru: { type: String, required: true },
    en: { type: String, required: true },
  },
  price: {
    type: Number,
    required: [true, 'Narx kiritish majburiy'],
    min: [0, 'Narx 0 dan kichik bo\'lmasligi kerak'],
  },
  images: [{
    type: String,
    required: true,
  }],
  capacity: {
    adults: {
      type: Number,
      required: true,
      min: 1,
    },
    children: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  beds: {
    type: String,
    required: true,
  },
  size: {
    type: Number,
    required: true,
  },
  amenities: [{
    type: String,
  }],
  features: [{
    uz: String,
    ru: String,
    en: String,
  }],
  isAvailable: {
    type: Boolean,
    default: true,
  },
  category: {
    type: String,
    enum: ['standard', 'deluxe', 'suite', 'family'],
    default: 'standard',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update timestamp on save
roomSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Room', roomSchema);
