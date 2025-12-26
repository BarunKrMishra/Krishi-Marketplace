const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  event_type: {
    type: String,
    enum: ['page_view', 'listing_view', 'listing_created', 'message_sent', 'search_performed', 'user_registered', 'transaction_completed'],
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  },
  ip_address: {
    type: String
  },
  user_agent: {
    type: String
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for analytics_id (backward compatibility)
analyticsSchema.virtual('analytics_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
analyticsSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.analytics_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
analyticsSchema.index({ event_type: 1, created_at: -1 });
analyticsSchema.index({ user_id: 1 });
analyticsSchema.index({ listing_id: 1 });

const Analytics = mongoose.model('Analytics', analyticsSchema);

module.exports = Analytics;
