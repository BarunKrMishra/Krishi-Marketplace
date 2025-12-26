const { Analytics, User, Listing } = require('../models');

// Track event
const trackEvent = async (req, res) => {
  try {
    const { event_type, listing_id, metadata } = req.body;

    const analytics = await Analytics.create({
      event_type,
      user_id: req.user?._id || null,
      listing_id: listing_id || null,
      metadata: metadata || {},
      ip_address: req.ip || req.connection.remoteAddress,
      user_agent: req.get('user-agent')
    });

    const analyticsObj = analytics.toJSON();
    analyticsObj.analytics_id = analytics._id.toString();
    delete analyticsObj._id;

    res.json({
      success: true,
      data: { analytics: analyticsObj }
    });
  } catch (error) {
    console.error('Track Event Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to track event',
      error: error.message
    });
  }
};

// Get dashboard analytics (for admin)
const getDashboardAnalytics = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const query = {};

    if (start_date && end_date) {
      query.created_at = {
        $gte: new Date(start_date),
        $lte: new Date(end_date)
      };
    }

    const [
      totalEvents,
      pageViews,
      listingViews,
      listingsCreated,
      messagesSent,
      searchesPerformed,
      usersRegistered,
      transactionsCompleted
    ] = await Promise.all([
      Analytics.countDocuments(query),
      Analytics.countDocuments({ ...query, event_type: 'page_view' }),
      Analytics.countDocuments({ ...query, event_type: 'listing_view' }),
      Analytics.countDocuments({ ...query, event_type: 'listing_created' }),
      Analytics.countDocuments({ ...query, event_type: 'message_sent' }),
      Analytics.countDocuments({ ...query, event_type: 'search_performed' }),
      Analytics.countDocuments({ ...query, event_type: 'user_registered' }),
      Analytics.countDocuments({ ...query, event_type: 'transaction_completed' })
    ]);

    // Get daily active users
    const dailyActiveUsers = await Analytics.aggregate([
      { $match: query },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$created_at' } },
          count: { $addToSet: '$user_id' }
        }
      },
      {
        $project: {
          date: '$_id',
          count: { $size: '$count' }
        }
      },
      { $sort: { date: -1 } },
      { $limit: 30 }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalEvents,
          pageViews,
          listingViews,
          listingsCreated,
          messagesSent,
          searchesPerformed,
          usersRegistered,
          transactionsCompleted
        },
        dailyActiveUsers: dailyActiveUsers.map(item => ({
          date: item.date,
          count: item.count
        }))
      }
    });
  } catch (error) {
    console.error('Get Dashboard Analytics Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics',
      error: error.message
    });
  }
};

// Get user analytics
const getUserAnalytics = async (req, res) => {
  try {
    const { user_id } = req.params;
    const userId = user_id || req.user._id;

    const analytics = await Analytics.find({ user_id: userId })
      .populate('listing_id', 'crop_name')
      .sort({ created_at: -1 })
      .limit(100)
      .lean();

    const transformed = analytics.map(anal => {
      const analObj = {
        analytics_id: anal._id.toString(),
        ...anal,
        listing: anal.listing_id ? {
          listing_id: anal.listing_id._id ? anal.listing_id._id.toString() : anal.listing_id.toString(),
          crop_name: anal.listing_id.crop_name
        } : null
      };
      delete analObj.listing_id;
      delete analObj._id;
      return analObj;
    });

    res.json({
      success: true,
      data: { analytics: transformed }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user analytics',
      error: error.message
    });
  }
};

module.exports = {
  trackEvent,
  getDashboardAnalytics,
  getUserAnalytics
};
