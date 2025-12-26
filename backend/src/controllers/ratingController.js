const { Rating, User, Listing } = require('../models');

// Submit rating
const submitRating = async (req, res) => {
  try {
    const { rated_user_id, listing_id, rating, review } = req.body;

    if (!rated_user_id || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Rated user ID and rating are required'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Don't allow rating yourself
    if (rated_user_id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot rate yourself'
      });
    }

    // Check if already rated
    const existingRating = await Rating.findOne({
      rater_id: req.user._id,
      rated_user_id,
      listing_id: listing_id || null
    });

    if (existingRating) {
      // Update existing rating
      existingRating.rating = rating;
      existingRating.review = review || existingRating.review;
      await existingRating.save();

      const ratingObj = existingRating.toJSON();
      ratingObj.rating_id = existingRating._id.toString();
      delete ratingObj._id;

      return res.json({
        success: true,
        message: 'Rating updated successfully',
        data: { rating: ratingObj }
      });
    }

    // Create new rating
    const newRating = await Rating.create({
      rater_id: req.user._id,
      rated_user_id,
      listing_id: listing_id || null,
      rating,
      review: review || null
    });

    const ratingObj = newRating.toJSON();
    ratingObj.rating_id = newRating._id.toString();
    delete ratingObj._id;

    res.status(201).json({
      success: true,
      message: 'Rating submitted successfully',
      data: { rating: ratingObj }
    });
  } catch (error) {
    console.error('Submit Rating Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit rating',
      error: error.message
    });
  }
};

// Get user ratings
const getUserRatings = async (req, res) => {
  try {
    const { user_id } = req.params;

    const ratings = await Rating.find({ rated_user_id: user_id })
      .populate('rater_id', 'name')
      .populate('listing_id', 'crop_name')
      .sort({ created_at: -1 })
      .lean();

    // Calculate average rating
    const averageRating = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    const transformed = ratings.map(rating => {
      const ratingObj = {
        rating_id: rating._id.toString(),
        ...rating,
        rater: rating.rater_id ? {
          user_id: rating.rater_id._id ? rating.rater_id._id.toString() : rating.rater_id.toString(),
          name: rating.rater_id.name
        } : null,
        listing: rating.listing_id ? {
          listing_id: rating.listing_id._id ? rating.listing_id._id.toString() : rating.listing_id.toString(),
          crop_name: rating.listing_id.crop_name
        } : null
      };
      delete ratingObj.rater_id;
      delete ratingObj.listing_id;
      delete ratingObj._id;
      return ratingObj;
    });

    res.json({
      success: true,
      data: {
        ratings: transformed,
        averageRating: parseFloat(averageRating.toFixed(2)),
        totalRatings: ratings.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ratings',
      error: error.message
    });
  }
};

module.exports = {
  submitRating,
  getUserRatings
};
