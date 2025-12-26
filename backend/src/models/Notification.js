const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['listing_approved', 'listing_rejected', 'new_message', 'listing_sold', 'new_inquiry', 'admin_action'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  related_listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  },
  related_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  is_read: {
    type: Boolean,
    default: false
  },
  read_at: {
    type: Date
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for notification_id (backward compatibility)
notificationSchema.virtual('notification_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
notificationSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.notification_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
notificationSchema.index({ user_id: 1, is_read: 1 });
notificationSchema.index({ created_at: -1 });

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;
