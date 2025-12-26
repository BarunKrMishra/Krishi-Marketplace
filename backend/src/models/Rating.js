const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  rater_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rated_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String
  },
  transaction_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Transaction'
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for rating_id (backward compatibility)
ratingSchema.virtual('rating_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
ratingSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.rating_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Unique compound index
ratingSchema.index({ rater_id: 1, rated_user_id: 1, listing_id: 1 }, { unique: true });
ratingSchema.index({ rated_user_id: 1 });

const Rating = mongoose.model('Rating', ratingSchema);

module.exports = Rating;
