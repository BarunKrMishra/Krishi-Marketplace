const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  feedback_type: {
    type: String,
    enum: ['bug', 'feature_request', 'improvement', 'complaint', 'compliment', 'general'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'in_progress', 'resolved', 'rejected'],
    default: 'pending'
  },
  reviewed_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewed_at: {
    type: Date
  },
  response: {
    type: String
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for feedback_id (backward compatibility)
feedbackSchema.virtual('feedback_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
feedbackSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.feedback_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
feedbackSchema.index({ status: 1 });
feedbackSchema.index({ user_id: 1 });
feedbackSchema.index({ feedback_type: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;
