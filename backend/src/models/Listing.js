const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  crop_name: {
    type: String,
    required: true,
    trim: true
  },
  crop_category: {
    type: String,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  quantity_unit: {
    type: String,
    default: 'kg'
  },
  price_per_unit: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'INR'
  },
  description: {
    type: String
  },
  image_urls: {
    type: [String],
    default: []
  },
  location_district: {
    type: String,
    trim: true
  },
  location_state: {
    type: String,
    trim: true
  },
  location_pincode: {
    type: String,
    trim: true
  },
  delivery_method: {
    type: String,
    enum: ['buyer_pickup', 'farmer_delivery', 'both']
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'sold', 'expired', 'rejected'],
    default: 'pending'
  },
  admin_approved: {
    type: Boolean,
    default: false
  },
  admin_approved_at: {
    type: Date
  },
  admin_approved_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  expires_at: {
    type: Date
  }
}, {
  timestamps: true
});

// Virtual for listing_id (backward compatibility)
listingSchema.virtual('listing_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
listingSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.listing_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
listingSchema.index({ user_id: 1 });
listingSchema.index({ status: 1, admin_approved: 1 });
listingSchema.index({ crop_name: 'text', description: 'text', crop_category: 'text' });
listingSchema.index({ location_state: 1, location_district: 1 });

const Listing = mongoose.model('Listing', listingSchema);

module.exports = Listing;
