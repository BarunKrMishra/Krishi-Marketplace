const { Subscription, User } = require('../models');

// Get user subscription
const getUserSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user_id: req.user._id,
      status: 'active'
    })
      .sort({ created_at: -1 })
      .lean();

    if (subscription) {
      const subObj = {
        subscription_id: subscription._id.toString(),
        ...subscription
      };
      delete subObj._id;
      res.json({
        success: true,
        data: {
          subscription: subObj,
          isPremium: subscription.plan_type !== 'free'
        }
      });
    } else {
      res.json({
        success: true,
        data: {
          subscription: { plan_type: 'free', status: 'active' },
          isPremium: false
        }
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch subscription',
      error: error.message
    });
  }
};

// Create subscription
const createSubscription = async (req, res) => {
  try {
    const { plan_type, payment_id, amount_paid } = req.body;

    if (!plan_type || !['premium_farmer', 'premium_buyer'].includes(plan_type)) {
      return res.status(400).json({
        success: false,
        message: 'Valid plan type is required'
      });
    }

    // Cancel existing active subscription
    await Subscription.updateMany(
      {
        user_id: req.user._id,
        status: 'active'
      },
      {
        status: 'cancelled'
      }
    );

    // Create new subscription
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1); // 1 month subscription

    const subscription = await Subscription.create({
      user_id: req.user._id,
      plan_type,
      status: 'active',
      start_date: new Date(),
      end_date: endDate,
      payment_id: payment_id || null,
      amount_paid: amount_paid || null
    });

    const subObj = subscription.toJSON();
    subObj.subscription_id = subscription._id.toString();
    delete subObj._id;

    res.status(201).json({
      success: true,
      message: 'Subscription created successfully',
      data: { subscription: subObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create subscription',
      error: error.message
    });
  }
};

// Check subscription status (middleware helper)
const checkPremiumAccess = (requiredPlan) => {
  return async (req, res, next) => {
    try {
      const subscription = await Subscription.findOne({
        user_id: req.user._id,
        status: 'active',
        plan_type: { $in: ['premium_farmer', 'premium_buyer'] },
        end_date: { $gt: new Date() }
      });

      if (!subscription) {
        return res.status(403).json({
          success: false,
          message: 'Premium subscription required',
          data: { requiresPremium: true }
        });
      }

      req.subscription = subscription;
      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = {
  getUserSubscription,
  createSubscription,
  checkPremiumAccess
};
