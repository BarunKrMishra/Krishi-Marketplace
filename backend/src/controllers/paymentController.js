const { Transaction, Listing, User } = require('../models');

// Initialize Razorpay (only if keys are provided)
let razorpayInstance = null;
try {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    const Razorpay = require('razorpay');
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
  }
} catch (error) {
  console.warn('Razorpay not configured. Payment features will be disabled.');
}

// Create payment order
const createPaymentOrder = async (req, res) => {
  try {
    if (!razorpayInstance) {
      return res.status(503).json({
        success: false,
        message: 'Payment service not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET'
      });
    }

    const { listing_id, quantity } = req.body;

    if (!listing_id || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Listing ID and quantity are required'
      });
    }

    const listing = await Listing.findById(listing_id)
      .populate('user_id', 'name');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    if (listing.status !== 'active' || !listing.admin_approved) {
      return res.status(400).json({
        success: false,
        message: 'Listing is not available for purchase'
      });
    }

    if (parseFloat(quantity) > parseFloat(listing.quantity)) {
      return res.status(400).json({
        success: false,
        message: 'Requested quantity exceeds available quantity'
      });
    }

    const totalAmount = parseFloat(quantity) * parseFloat(listing.price_per_unit);
    const amountInPaise = Math.round(totalAmount * 100); // Razorpay uses paise

    // Create Razorpay order
    const options = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `order_${listing_id}_${Date.now()}`,
      notes: {
        listing_id: listing_id.toString(),
        buyer_id: req.user._id.toString(),
        farmer_id: listing.user_id.toString(),
        quantity: quantity.toString()
      }
    };

    const order = await razorpayInstance.orders.create(options);

    // Create transaction record
    const transaction = await Transaction.create({
      listing_id,
      buyer_id: req.user._id,
      farmer_id: listing.user_id,
      quantity: parseFloat(quantity),
      price_per_unit: parseFloat(listing.price_per_unit),
      total_amount: totalAmount,
      payment_status: 'pending',
      delivery_status: 'pending'
    });

    const transactionObj = transaction.toJSON();
    transactionObj.transaction_id = transaction._id.toString();
    delete transactionObj._id;

    res.json({
      success: true,
      data: {
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        transaction_id: transactionObj.transaction_id
      }
    });
  } catch (error) {
    console.error('Create Payment Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment order',
      error: error.message
    });
  }
};

// Verify payment
const verifyPayment = async (req, res) => {
  try {
    const { order_id, payment_id, signature, transaction_id } = req.body;

    if (!order_id || !payment_id || !signature) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification data is required'
      });
    }

    // Verify signature
    const crypto = require('crypto');
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${order_id}|${payment_id}`)
      .digest('hex');

    if (generatedSignature !== signature) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature'
      });
    }

    // Update transaction
    const transaction = await Transaction.findById(transaction_id);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found'
      });
    }

    transaction.payment_status = 'completed';
    transaction.payment_method = 'razorpay';
    transaction.payment_id = payment_id;
    await transaction.save();

    // Update listing quantity
    const listing = await Listing.findById(transaction.listing_id);
    const newQuantity = parseFloat(listing.quantity) - parseFloat(transaction.quantity);
    if (newQuantity <= 0) {
      listing.status = 'sold';
      listing.quantity = 0;
    } else {
      listing.quantity = newQuantity;
    }
    await listing.save();

    // Create notification
    const { createNotification } = require('./notificationController');
    await createNotification(
      transaction.farmer_id,
      'transaction_completed',
      'Transaction Completed',
      `Your listing has been purchased. Amount: ₹${transaction.total_amount}`,
      transaction.listing_id.toString(),
      transaction.buyer_id.toString()
    );

    const transactionObj = transaction.toJSON();
    transactionObj.transaction_id = transaction._id.toString();
    delete transactionObj._id;

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: { transaction: transactionObj }
    });
  } catch (error) {
    console.error('Verify Payment Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify payment',
      error: error.message
    });
  }
};

// Get user transactions
const getUserTransactions = async (req, res) => {
  try {
    const { role } = req.user;
    const query = role === 'farmer' 
      ? { farmer_id: req.user._id }
      : { buyer_id: req.user._id };

    const transactions = await Transaction.find(query)
      .populate('listing_id', 'crop_name')
      .populate('buyer_id', 'name phone_number')
      .populate('farmer_id', 'name phone_number')
      .sort({ created_at: -1 })
      .lean();

    const transformed = transactions.map(trans => {
      const transObj = {
        transaction_id: trans._id.toString(),
        ...trans,
        listing: trans.listing_id ? {
          listing_id: trans.listing_id._id ? trans.listing_id._id.toString() : trans.listing_id.toString(),
          crop_name: trans.listing_id.crop_name
        } : null,
        buyer: trans.buyer_id ? {
          user_id: trans.buyer_id._id ? trans.buyer_id._id.toString() : trans.buyer_id.toString(),
          name: trans.buyer_id.name,
          phone_number: trans.buyer_id.phone_number
        } : null,
        farmer: trans.farmer_id ? {
          user_id: trans.farmer_id._id ? trans.farmer_id._id.toString() : trans.farmer_id.toString(),
          name: trans.farmer_id.name,
          phone_number: trans.farmer_id.phone_number
        } : null
      };
      delete transObj.listing_id;
      delete transObj.buyer_id;
      delete transObj.farmer_id;
      delete transObj._id;
      return transObj;
    });

    res.json({
      success: true,
      data: { transactions: transformed }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transactions',
      error: error.message
    });
  }
};

module.exports = {
  createPaymentOrder,
  verifyPayment,
  getUserTransactions
};
