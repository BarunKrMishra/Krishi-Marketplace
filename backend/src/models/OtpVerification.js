const mongoose = require('mongoose');

const otpVerificationSchema = new mongoose.Schema({
  phone_number: {
    type: String,
    required: true,
    trim: true
  },
  otp_code: {
    type: String,
    required: true
  },
  is_verified: {
    type: Boolean,
    default: false
  },
  expires_at: {
    type: Date,
    required: true
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Indexes
otpVerificationSchema.index({ phone_number: 1 });
otpVerificationSchema.index({ expires_at: 1 }, { expireAfterSeconds: 0 });

const OtpVerification = mongoose.model('OtpVerification', otpVerificationSchema);

module.exports = OtpVerification;
