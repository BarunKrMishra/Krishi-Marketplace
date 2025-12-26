const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  listing_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  buyer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  farmer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  price_per_unit: {
    type: Number,
    required: true,
    min: 0
  },
  total_amount: {
    type: Number,
    required: true,
    min: 0
  },
  payment_status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  payment_method: {
    type: String
  },
  payment_id: {
    type: String
  },
  delivery_status: {
    type: String,
    enum: ['pending', 'confirmed', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  delivery_address: {
    type: String
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

// Virtual for transaction_id (backward compatibility)
transactionSchema.virtual('transaction_id').get(function() {
  return this._id.toString();
});

// Ensure virtual fields are serialized
transactionSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    ret.transaction_id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

// Indexes
transactionSchema.index({ buyer_id: 1 });
transactionSchema.index({ farmer_id: 1 });
transactionSchema.index({ listing_id: 1 });
transactionSchema.index({ payment_status: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;
