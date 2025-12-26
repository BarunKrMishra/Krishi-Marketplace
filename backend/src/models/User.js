const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    enum: ['farmer', 'buyer', 'admin'],
    required: true
  },
  phone_number: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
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
  profile_image_url: {
    type: String
  },
  is_verified: {
    type: Boolean,
    default: false
  },
  is_active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for user_id (backward compatibility)
userSchema.virtual('user_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
userSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.user_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
userSchema.index({ phone_number: 1 });
userSchema.index({ role: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;
