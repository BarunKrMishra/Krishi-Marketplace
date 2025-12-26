const { Listing, User, Report, Message } = require('../models');
const { createNotification } = require('./notificationController');
const { clearPattern } = require('../utils/cache');
const mongoose = require('mongoose');

// Dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalFarmers,
      totalBuyers,
      totalListings,
      pendingListings,
      activeListings,
      totalReports,
      pendingReports
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'farmer' }),
      User.countDocuments({ role: 'buyer' }),
      Listing.countDocuments(),
      Listing.countDocuments({ status: 'pending' }),
      Listing.countDocuments({ status: 'active', admin_approved: true }),
      Report.countDocuments(),
      Report.countDocuments({ status: 'pending' })
    ]);

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          farmers: totalFarmers,
          buyers: totalBuyers
        },
        listings: {
          total: totalListings,
          pending: pendingListings,
          active: activeListings
        },
        reports: {
          total: totalReports,
          pending: pendingReports
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard stats',
      error: error.message
    });
  }
};

// Approve listing
const approveListing = async (req, res) => {
  console.log('\n========================================');
  console.log('✅ APPROVE LISTING CALLED');
  console.log('Listing ID:', req.params.listing_id);
  console.log('Admin User ID:', req.user?._id);
  console.log('========================================\n');
  
  try {
    const { listing_id } = req.params;
    console.log('🔍 Finding listing with ID:', listing_id);
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(listing_id)) {
      console.error('❌ Invalid listing ID format:', listing_id);
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID format'
      });
    }
    
    const listing = await Listing.findById(listing_id);

    if (!listing) {
      console.error('❌ Listing not found:', listing_id);
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    console.log('📋 Listing found:', {
      id: listing._id.toString(),
      crop: listing.crop_name,
      current_approved: listing.admin_approved,
      current_status: listing.status
    });

    console.log('🔄 Updating listing...');
    
    const updatedListing = await Listing.findByIdAndUpdate(
      listing_id,
      {
        admin_approved: true,
        admin_approved_at: new Date(),
        admin_approved_by: req.user._id,
        status: 'active'
      },
      { new: true, runValidators: true }
    );

    if (!updatedListing) {
      console.error('❌ Failed to update listing');
      return res.status(500).json({
        success: false,
        message: 'Failed to update listing'
      });
    }

    console.log('✅ Listing updated successfully');
    console.log('📋 Updated listing:', {
      id: updatedListing._id.toString(),
      approved: updatedListing.admin_approved,
      status: updatedListing.status
    });

    // Clear cache so buyers can see the newly approved listing
    try {
      await clearPattern('listings:*');
      console.log('✅ Cache cleared');
    } catch (cacheError) {
      console.warn('⚠️ Cache clear error (non-critical):', cacheError.message);
    }

    // Notify farmer (non-blocking)
    try {
      await createNotification(
        updatedListing.user_id,
        'listing_approved',
        'Listing Approved',
        `Your listing "${updatedListing.crop_name}" has been approved and is now active`,
        updatedListing._id
      );
      console.log('✅ Notification created');
    } catch (notifError) {
      console.warn('⚠️ Notification error (non-critical):', notifError.message);
    }

    console.log('✅✅✅ APPROVAL SUCCESSFUL ✅✅✅\n');
    
    const listingObj = updatedListing.toJSON();
    listingObj.listing_id = updatedListing._id.toString();
    delete listingObj._id;

    res.json({
      success: true,
      message: 'Listing approved successfully',
      data: { listing: listingObj }
    });
  } catch (error) {
    console.error('❌❌❌ APPROVAL ERROR ❌❌❌');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
    console.error('========================================\n');
    
    res.status(500).json({
      success: false,
      message: 'Failed to approve listing',
      error: error.message
    });
  }
};

// Reject listing
const rejectListing = async (req, res) => {
  console.log('\n========================================');
  console.log('❌ REJECT LISTING CALLED');
  console.log('Listing ID:', req.params.listing_id);
  console.log('========================================\n');
  
  try {
    const { listing_id } = req.params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(listing_id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID format'
      });
    }
    
    const listing = await Listing.findById(listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      listing_id,
      {
        admin_approved: false,
        status: 'rejected'
      },
      { new: true, runValidators: true }
    );

    // Clear cache
    try {
      await clearPattern('listings:*');
    } catch (cacheError) {
      console.warn('⚠️ Cache clear error (non-critical):', cacheError.message);
    }

    if (!updatedListing) {
      return res.status(500).json({
        success: false,
        message: 'Failed to update listing'
      });
    }

    // Notify farmer (non-blocking)
    try {
      await createNotification(
        updatedListing.user_id,
        'listing_rejected',
        'Listing Rejected',
        `Your listing "${updatedListing.crop_name}" has been rejected. Please review and resubmit.`,
        updatedListing._id
      );
    } catch (notifError) {
      console.warn('⚠️ Notification error (non-critical):', notifError.message);
    }

    const listingObj = updatedListing.toJSON();
    listingObj.listing_id = updatedListing._id.toString();
    delete listingObj._id;

    res.json({
      success: true,
      message: 'Listing rejected successfully',
      data: { listing: listingObj }
    });
  } catch (error) {
    console.error('❌ REJECT ERROR:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to reject listing',
      error: error.message
    });
  }
};

// Get all listings (admin)
const getAllListings = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [listings, count] = await Promise.all([
      Listing.find(query)
        .populate('user_id', 'name phone_number')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Listing.countDocuments(query)
    ]);

    const transformedListings = listings.map(listing => {
      const listingObj = {
        listing_id: listing._id.toString(),
        ...listing,
        farmer: listing.user_id ? {
          user_id: listing.user_id._id ? listing.user_id._id.toString() : listing.user_id.toString(),
          name: listing.user_id.name,
          phone_number: listing.user_id.phone_number
        } : null
      };
      delete listingObj.user_id;
      delete listingObj._id;
      return listingObj;
    });

    res.json({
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
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listings',
      error: error.message
    });
  }
};

// Get all reports
const getAllReports = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reports, count] = await Promise.all([
      Report.find(query)
        .populate('listing_id', 'crop_name')
        .populate('user_id', 'name')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Report.countDocuments(query)
    ]);

    const transformedReports = reports.map(report => {
      const reportObj = {
        report_id: report._id.toString(),
        ...report,
        listing: report.listing_id ? {
          listing_id: report.listing_id._id ? report.listing_id._id.toString() : report.listing_id.toString(),
          crop_name: report.listing_id.crop_name
        } : null,
        reporter: report.user_id ? {
          user_id: report.user_id._id ? report.user_id._id.toString() : report.user_id.toString(),
          name: report.user_id.name
        } : null
      };
      delete reportObj.listing_id;
      delete reportObj.user_id;
      delete reportObj._id;
      return reportObj;
    });

    res.json({
      success: true,
      data: {
        reports: transformedReports,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit))
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reports',
      error: error.message
    });
  }
};

// Update report status
const updateReportStatus = async (req, res) => {
  try {
    const { report_id } = req.params;
    const { status } = req.body;

    if (!['pending', 'reviewed', 'resolved', 'dismissed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const report = await Report.findById(report_id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    report.status = status;
    report.reviewed_by = req.user._id;
    report.reviewed_at = new Date();
    await report.save();

    const reportObj = report.toJSON();
    reportObj.report_id = report._id.toString();
    delete reportObj._id;

    res.json({
      success: true,
      message: 'Report status updated successfully',
      data: { report: reportObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update report',
      error: error.message
    });
  }
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (role && role !== 'all') {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone_number: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [users, count] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      User.countDocuments(query)
    ]);

    // Get listing counts for each user
    const userIds = users.map(u => u._id);
    const listingCounts = await Listing.aggregate([
      { $match: { user_id: { $in: userIds } } },
      { $group: { _id: '$user_id', count: { $sum: 1 } } }
    ]);

    const listingCountMap = {};
    listingCounts.forEach(lc => {
      listingCountMap[lc._id.toString()] = lc.count;
    });

    const transformedUsers = users.map(user => {
      const userObj = {
        user_id: user._id.toString(),
        ...user,
        listings_count: listingCountMap[user._id.toString()] || 0,
        is_active: user.is_active !== false // Default to true if not set
      };
      delete userObj._id;
      return userObj;
    });

    res.json({
      success: true,
      data: {
        users: transformedUsers,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit))
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error.message
    });
  }
};

// Update user status (activate/deactivate)
const updateUserStatus = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { is_active } = req.body;

    if (typeof is_active !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'is_active must be a boolean value'
      });
    }

    // Don't allow deactivating admin users
    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role === 'admin' && !is_active) {
      return res.status(400).json({
        success: false,
        message: 'Cannot deactivate admin users'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      user_id,
      { is_active },
      { new: true }
    ).select('-password').lean();

    const userObj = {
      user_id: updatedUser._id.toString(),
      ...updatedUser
    };
    delete userObj._id;

    res.json({
      success: true,
      message: `User ${is_active ? 'activated' : 'deactivated'} successfully`,
      data: { user: userObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update user status',
      error: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  approveListing,
  rejectListing,
  getAllListings,
  getAllReports,
  updateReportStatus,
  getAllUsers,
  updateUserStatus
};
