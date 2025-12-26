const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  },
  sender_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message_content: {
    type: String,
    required: true
  },
  is_read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for message_id (backward compatibility)
messageSchema.virtual('message_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
messageSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.message_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
messageSchema.index({ sender_id: 1, receiver_id: 1 });
messageSchema.index({ listing_id: 1 });
messageSchema.index({ created_at: -1 });

const Message = mongoose.model('Message', messageSchema);

module.exports = Message;
