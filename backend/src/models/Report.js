const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reported_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reason: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'resolved', 'dismissed'],
    default: 'pending'
  },
  reviewed_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewed_at: {
    type: Date
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for report_id (backward compatibility)
reportSchema.virtual('report_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
reportSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.report_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
reportSchema.index({ status: 1 });
reportSchema.index({ listing_id: 1 });
reportSchema.index({ user_id: 1 });

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;
