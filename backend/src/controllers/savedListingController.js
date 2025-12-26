const { SavedListing, Listing, User } = require('../models');

// Save a listing
const saveListing = async (req, res) => {
  try {
    const { listing_id } = req.body;

    if (!listing_id) {
      return res.status(400).json({
        success: false,
        message: 'Listing ID is required'
      });
    }

    // Verify listing exists
    const listing = await Listing.findById(listing_id);
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    // Check if already saved
    const existing = await SavedListing.findOne({
      user_id: req.user._id,
      listing_id
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Listing already saved'
      });
    }

    const savedListing = await SavedListing.create({
      user_id: req.user._id,
      listing_id
    });

    const savedObj = savedListing.toJSON();
    savedObj.saved_id = savedListing._id.toString();
    delete savedObj._id;

    res.status(201).json({
      success: true,
      message: 'Listing saved successfully',
      data: { savedListing: savedObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to save listing',
      error: error.message
    });
  }
};

// Unsave a listing
const unsaveListing = async (req, res) => {
  try {
    const { listing_id } = req.params;

    const savedListing = await SavedListing.findOne({
      user_id: req.user._id,
      listing_id
    });

    if (!savedListing) {
      return res.status(404).json({
        success: false,
        message: 'Saved listing not found'
      });
    }

    await SavedListing.findByIdAndDelete(savedListing._id);

    res.json({
      success: true,
      message: 'Listing unsaved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to unsave listing',
      error: error.message
    });
  }
};

// Get saved listings
const getSavedListings = async (req, res) => {
  try {
    const savedListings = await SavedListing.find({ user_id: req.user._id })
      .populate({
        path: 'listing_id',
        populate: {
          path: 'user_id',
          select: 'name phone_number location_state location_district'
        }
      })
      .sort({ created_at: -1 })
      .lean();

    const transformed = savedListings.map(saved => {
      const savedObj = {
        saved_id: saved._id.toString(),
        ...saved,
        listing: saved.listing_id ? {
          listing_id: saved.listing_id._id.toString(),
          ...saved.listing_id,
          farmer: saved.listing_id.user_id ? {
            user_id: saved.listing_id.user_id._id ? saved.listing_id.user_id._id.toString() : saved.listing_id.user_id.toString(),
            name: saved.listing_id.user_id.name,
            phone_number: saved.listing_id.user_id.phone_number,
            location_state: saved.listing_id.user_id.location_state,
            location_district: saved.listing_id.user_id.location_district
          } : null
        } : null
      };
      delete savedObj.listing_id;
      delete savedObj._id;
      if (savedObj.listing) {
        delete savedObj.listing.user_id;
        delete savedObj.listing._id;
      }
      return savedObj;
    });

    res.json({
      success: true,
      data: { savedListings: transformed }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch saved listings',
      error: error.message
    });
  }
};

module.exports = {
  saveListing,
  unsaveListing,
  getSavedListings
};
