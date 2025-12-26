const mongoose = require('mongoose');

const savedListingSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false }
});

// Virtual for saved_id (backward compatibility)
savedListingSchema.virtual('saved_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
savedListingSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.saved_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Unique compound index
savedListingSchema.index({ user_id: 1, listing_id: 1 }, { unique: true });

const SavedListing = mongoose.model('SavedListing', savedListingSchema);

module.exports = SavedListing;
