const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan_type: {
    type: String,
    enum: ['free', 'premium_farmer', 'premium_buyer'],
    default: 'free'
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'cancelled'],
    default: 'active'
  },
  start_date: {
    type: Date,
    default: Date.now
  },
  end_date: {
    type: Date
  },
  payment_id: {
    type: String
  },
  amount_paid: {
    type: Number,
    min: 0
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for subscription_id (backward compatibility)
subscriptionSchema.virtual('subscription_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
subscriptionSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.subscription_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
subscriptionSchema.index({ user_id: 1 });
subscriptionSchema.index({ status: 1 });

const Subscription = mongoose.model('Subscription', subscriptionSchema);

module.exports = Subscription;
