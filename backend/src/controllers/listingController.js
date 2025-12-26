const { Listing, User } = require('../models');
const { createNotification } = require('./notificationController');
const { clearPattern } = require('../utils/cache');
const { processImages } = require('../utils/imageService');

// Create listing
const createListing = async (req, res) => {
  try {
    const {
      crop_name,
      crop_category,
      quantity,
      quantity_unit,
      price_per_unit,
      description,
      image_urls,
      location_district,
      location_state,
      location_pincode,
      delivery_method
    } = req.body;

    if (!crop_name || !quantity || !price_per_unit) {
      return res.status(400).json({
        success: false,
        message: 'Crop name, quantity, and price are required'
      });
    }

    // Only farmers can create listings
    if (req.user.role !== 'farmer') {
      return res.status(403).json({
        success: false,
        message: 'Only farmers can create listings'
      });
    }

    // Process uploaded images
    let finalImageUrls = [];
    if (req.files && req.files.length > 0) {
      console.log(`📸 Processing ${req.files.length} image(s)...`);
      finalImageUrls = await processImages(req.files);
      console.log(`✅ Processed ${finalImageUrls.length} image(s) as Base64 data URIs`);
      console.log(`📏 First image preview: ${finalImageUrls[0] ? finalImageUrls[0].substring(0, 50) + '...' : 'N/A'}`);
    } else if (image_urls) {
      // If image_urls is provided as string (from JSON), parse it
      finalImageUrls = Array.isArray(image_urls) ? image_urls : JSON.parse(image_urls || '[]');
      console.log(`📸 Using provided image_urls: ${finalImageUrls.length} image(s)`);
    } else {
      console.log('⚠️ No images provided in request');
    }

    const listing = await Listing.create({
      user_id: req.user._id,
      crop_name,
      crop_category,
      quantity: parseFloat(quantity),
      quantity_unit: quantity_unit || 'kg',
      price_per_unit: parseFloat(price_per_unit),
      description,
      image_urls: finalImageUrls,
      location_district: location_district || req.user.location_district,
      location_state: location_state || req.user.location_state,
      location_pincode: location_pincode || req.user.location_pincode,
      delivery_method: delivery_method || 'both',
      status: 'pending'
    });

    console.log(`✅ Listing created: ${listing._id}`);
    console.log(`📸 Listing has ${listing.image_urls ? listing.image_urls.length : 0} image(s)`);

    const listingJson = listing.toJSON();
    console.log(`📦 Listing JSON image_urls type: ${Array.isArray(listingJson.image_urls) ? 'Array' : typeof listingJson.image_urls}`);
    console.log(`📦 Listing JSON image_urls length: ${listingJson.image_urls ? listingJson.image_urls.length : 0}`);

    res.status(201).json({
      success: true,
      message: 'Listing created successfully',
      data: { 
        listing: {
          listing_id: listing._id.toString(),
          ...listingJson
        }
      }
    });
  } catch (error) {
    console.error('Create Listing Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create listing',
      error: error.message
    });
  }
};

// Get all listings (with filters)
const getListings = async (req, res) => {
  console.log('\n========================================');
  console.log('🔍 getListings CALLED');
  console.log('Time:', new Date().toISOString());
  console.log('Query params:', JSON.stringify(req.query));
  console.log('========================================\n');
  
  try {
    const {
      crop_name,
      location_state,
      location_district,
      min_price,
      max_price,
      min_quantity,
      status,
      page = 1,
      limit = 20
    } = req.query;
    
    console.log('📋 Processing query with filters:', { crop_name, location_state, status, page, limit });

    // Build MongoDB query
    const query = {
      status: status || 'active',
      admin_approved: true
    };

    // Full-text search using regex
    if (crop_name) {
      query.$or = [
        { crop_name: { $regex: crop_name, $options: 'i' } },
        { description: { $regex: crop_name, $options: 'i' } },
        { crop_category: { $regex: crop_name, $options: 'i' } }
      ];
    }

    if (location_state) {
      query.location_state = location_state;
    }

    if (location_district) {
      query.location_district = location_district;
    }

    if (min_price || max_price) {
      query.price_per_unit = {};
      if (min_price) query.price_per_unit.$gte = parseFloat(min_price);
      if (max_price) query.price_per_unit.$lte = parseFloat(max_price);
    }

    if (min_quantity) {
      query.quantity = { $gte: parseFloat(min_quantity) };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    console.log('🔍 Executing MongoDB query...');
    console.log('Query:', JSON.stringify(query, null, 2));
    
    // Execute query with pagination
    const [listings, count] = await Promise.all([
      Listing.find(query)
        .populate('user_id', 'name phone_number location_state location_district')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Listing.countDocuments(query)
    ]);

    console.log(`✅ Found ${count} listings, returning ${listings.length} rows`);

    // Transform listings to include farmer data and listing_id
    const transformedListings = listings.map(listing => {
      const listingObj = {
        listing_id: listing._id.toString(),
        ...listing,
        farmer: listing.user_id ? {
          user_id: listing.user_id._id ? listing.user_id._id.toString() : listing.user_id.toString(),
          name: listing.user_id.name,
          phone_number: listing.user_id.phone_number,
          location_state: listing.user_id.location_state,
          location_district: listing.user_id.location_district
        } : null
      };
      delete listingObj.user_id;
      delete listingObj._id;
      
      // Ensure image_urls is properly formatted and not empty
      if (listingObj.image_urls && Array.isArray(listingObj.image_urls)) {
        listingObj.image_urls = listingObj.image_urls.filter(url => url && url.trim().length > 0);
        if (listingObj.image_urls.length > 0) {
          const firstImagePreview = listingObj.image_urls[0].substring(0, 30);
          console.log(`📸 Listing ${listingObj.listing_id} has ${listingObj.image_urls.length} image(s), first image: ${firstImagePreview}...`);
        }
      } else if (!listingObj.image_urls) {
        listingObj.image_urls = [];
      }
      
      return listingObj;
    });
    
    if (transformedListings.length > 0) {
      console.log('📦 Sample listing:', {
        id: transformedListings[0].listing_id,
        crop: transformedListings[0].crop_name,
        approved: transformedListings[0].admin_approved,
        farmer: transformedListings[0].farmer?.name
      });
    }
    
    const response = {
      success: true,
      data: {
        listings: transformedListings,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit))
        }
      }
    };
    
    console.log('📦 Response prepared:', {
      listingsCount: transformedListings.length,
      pagination: response.data.pagination
    });

    console.log('\n========================================');
    console.log('✅ SENDING RESPONSE');
    console.log('Listings count:', transformedListings.length);
    console.log('========================================\n');
    
    if (!res.headersSent) {
      res.status(200).json(response);
      console.log('✅✅✅ RESPONSE SENT SUCCESSFULLY ✅✅✅');
    }
  } catch (error) {
    console.error('❌ Get Listings Error:', error);
    console.error('❌ Error stack:', error.stack);
    
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch listings',
        error: error.message
      });
    }
  }
};

// Get listing by ID
const getListingById = async (req, res) => {
  try {
    const { listing_id } = req.params;

    const listing = await Listing.findById(listing_id)
      .populate('user_id', 'name phone_number location_state location_district profile_image_url');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    const listingObj = listing.toJSON();
    listingObj.listing_id = listing._id.toString();
    listingObj.farmer = listing.user_id ? {
      user_id: listing.user_id._id ? listing.user_id._id.toString() : listing.user_id.toString(),
      name: listing.user_id.name,
      phone_number: listing.user_id.phone_number,
      location_state: listing.user_id.location_state,
      location_district: listing.user_id.location_district,
      profile_image_url: listing.user_id.profile_image_url
    } : null;
    delete listingObj.user_id;
    delete listingObj._id;

    // Ensure image_urls is properly formatted
    if (listingObj.image_urls && Array.isArray(listingObj.image_urls)) {
      listingObj.image_urls = listingObj.image_urls.filter(url => url && url.trim().length > 0);
      console.log(`📸 Listing ${listingObj.listing_id} detail has ${listingObj.image_urls.length} image(s)`);
    } else if (!listingObj.image_urls) {
      listingObj.image_urls = [];
    }

    res.json({
      success: true,
      data: { listing: listingObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listing',
      error: error.message
    });
  }
};

// Get farmer's listings
const getMyListings = async (req, res) => {
  try {
    if (req.user.role !== 'farmer') {
      return res.status(403).json({
        success: false,
        message: 'Only farmers can view their listings'
      });
    }

    const listings = await Listing.find({ user_id: req.user._id })
      .sort({ created_at: -1 })
      .lean();

    console.log(`📋 Found ${listings.length} listings for farmer`);

    const transformedListings = listings.map(listing => {
      const listingObj = {
        listing_id: listing._id.toString(),
        ...listing,
        _id: undefined
      };
      
      // Ensure image_urls is properly formatted
      if (listingObj.image_urls && Array.isArray(listingObj.image_urls)) {
        listingObj.image_urls = listingObj.image_urls.filter(url => url && url.trim().length > 0);
        if (listingObj.image_urls.length > 0) {
          console.log(`📸 Farmer listing ${listingObj.listing_id} has ${listingObj.image_urls.length} image(s)`);
        }
      } else if (!listingObj.image_urls) {
        listingObj.image_urls = [];
      }
      
      return listingObj;
    });

    res.json({
      success: true,
      data: { listings: transformedListings }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listings',
      error: error.message
    });
  }
};

// Update listing
const updateListing = async (req, res) => {
  try {
    const { listing_id } = req.params;
    const listing = await Listing.findById(listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    if (listing.user_id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing'
      });
    }

    const updateData = {};
    const allowedFields = [
      'crop_name', 'crop_category', 'quantity', 'quantity_unit',
      'price_per_unit', 'description', 'image_urls', 'delivery_method'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    Object.assign(listing, updateData);
    await listing.save();

    // Clear cache
    try {
      await clearPattern('listings:*');
      await clearPattern(`listing:${listing_id}`);
    } catch (cacheError) {
      console.warn('Cache clear error (non-critical):', cacheError.message);
    }

    const listingObj = listing.toJSON();
    listingObj.listing_id = listing._id.toString();
    delete listingObj._id;

    res.json({
      success: true,
      message: 'Listing updated successfully',
      data: { listing: listingObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update listing',
      error: error.message
    });
  }
};

// Mark listing as sold
const markAsSold = async (req, res) => {
  try {
    const { listing_id } = req.params;
    const listing = await Listing.findById(listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    if (listing.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    listing.status = 'sold';
    await listing.save();

    const listingObj = listing.toJSON();
    listingObj.listing_id = listing._id.toString();
    delete listingObj._id;

    res.json({
      success: true,
      message: 'Listing marked as sold',
      data: { listing: listingObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update listing',
      error: error.message
    });
  }
};

// Delete listing
const deleteListing = async (req, res) => {
  try {
    const { listing_id } = req.params;
    const listing = await Listing.findById(listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    if (listing.user_id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    await Listing.findByIdAndDelete(listing_id);

    res.json({
      success: true,
      message: 'Listing deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete listing',
      error: error.message
    });
  }
};

module.exports = {
  createListing,
  getListings,
  getListingById,
  getMyListings,
  updateListing,
  markAsSold,
  deleteListing
};
