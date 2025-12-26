const { Listing, Transaction, Message } = require('../models');

// Get price trends
const getPriceTrends = async (req, res) => {
  try {
    const { crop_name, location_state, days = 30 } = req.query;

    const query = {
      admin_approved: true,
      status: 'active',
      created_at: {
        $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000)
      }
    };

    if (crop_name) {
      query.crop_name = crop_name;
    }

    if (location_state) {
      query.location_state = location_state;
    }

    // Get average prices by date using aggregation
    const priceTrends = await Listing.aggregate([
      { $match: query },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$created_at' } },
          avg_price: { $avg: '$price_per_unit' },
          min_price: { $min: '$price_per_unit' },
          max_price: { $max: '$price_per_unit' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Get current market average (last 7 days)
    const currentAvgResult = await Listing.aggregate([
      {
        $match: {
          ...query,
          created_at: {
            $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
          }
        }
      },
      {
        $group: {
          _id: null,
          avg_price: { $avg: '$price_per_unit' }
        }
      }
    ]);

    const currentAverage = currentAvgResult.length > 0 ? currentAvgResult[0].avg_price : 0;

    res.json({
      success: true,
      data: {
        trends: priceTrends.map(trend => ({
          date: trend._id,
          avg_price: parseFloat(trend.avg_price.toFixed(2)),
          min_price: parseFloat(trend.min_price.toFixed(2)),
          max_price: parseFloat(trend.max_price.toFixed(2)),
          count: trend.count
        })),
        currentAverage: parseFloat(currentAverage.toFixed(2))
      }
    });
  } catch (error) {
    console.error('Get Price Trends Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch price trends',
      error: error.message
    });
  }
};

// Get market insights
const getMarketInsights = async (req, res) => {
  try {
    const { location_state } = req.query;

    const query = {
      admin_approved: true,
      status: 'active'
    };

    if (location_state) {
      query.location_state = location_state;
    }

    // Most popular crops
    const popularCrops = await Listing.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$crop_name',
          count: { $sum: 1 },
          avg_price: { $avg: '$price_per_unit' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Price ranges by crop
    const priceRanges = await Listing.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$crop_name',
          min_price: { $min: '$price_per_unit' },
          max_price: { $max: '$price_per_unit' },
          avg_price: { $avg: '$price_per_unit' }
        }
      }
    ]);

    // Demand indicators (based on messages per listing)
    const demandIndicators = await Message.aggregate([
      {
        $lookup: {
          from: 'listings',
          localField: 'listing_id',
          foreignField: '_id',
          as: 'listing'
        }
      },
      { $unwind: '$listing' },
      {
        $match: {
          'listing.admin_approved': true,
          'listing.status': 'active',
          ...(location_state ? { 'listing.location_state': location_state } : {})
        }
      },
      {
        $group: {
          _id: '$listing.crop_name',
          listing_count: { $addToSet: '$listing_id' },
          inquiry_count: { $sum: 1 }
        }
      },
      {
        $project: {
          crop_name: '$_id',
          listing_count: { $size: '$listing_count' },
          inquiry_count: 1
        }
      },
      { $sort: { inquiry_count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        popularCrops: popularCrops.map(crop => ({
          crop_name: crop._id,
          count: crop.count,
          avg_price: parseFloat(crop.avg_price.toFixed(2))
        })),
        priceRanges: priceRanges.map(range => ({
          crop_name: range._id,
          min_price: parseFloat(range.min_price.toFixed(2)),
          max_price: parseFloat(range.max_price.toFixed(2)),
          avg_price: parseFloat(range.avg_price.toFixed(2))
        })),
        demandIndicators: demandIndicators.map(indicator => ({
          crop_name: indicator.crop_name,
          listing_count: indicator.listing_count,
          inquiry_count: indicator.inquiry_count
        }))
      }
    });
  } catch (error) {
    console.error('Get Market Insights Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch market insights',
      error: error.message
    });
  }
};

module.exports = {
  getPriceTrends,
  getMarketInsights
};
