const { Report, Listing, User } = require('../models');

// Create report
const createReport = async (req, res) => {
  try {
    const { listing_id, reported_user_id, reason, description } = req.body;

    if (!reason) {
      return res.status(400).json({
        success: false,
        message: 'Reason is required'
      });
    }

    if (!listing_id && !reported_user_id) {
      return res.status(400).json({
        success: false,
        message: 'Either listing_id or reported_user_id is required'
      });
    }

    // Verify listing exists if provided
    if (listing_id) {
      const listing = await Listing.findById(listing_id);
      if (!listing) {
        return res.status(404).json({
          success: false,
          message: 'Listing not found'
        });
      }
    }

    // Verify reported user exists if provided
    if (reported_user_id) {
      const reportedUser = await User.findById(reported_user_id);
      if (!reportedUser) {
        return res.status(404).json({
          success: false,
          message: 'Reported user not found'
        });
      }
    }

    const report = await Report.create({
      listing_id: listing_id || null,
      user_id: req.user._id,
      reported_user_id: reported_user_id || null,
      reason,
      description,
      status: 'pending'
    });

    const reportObj = report.toJSON();
    reportObj.report_id = report._id.toString();
    delete reportObj._id;

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: { report: reportObj }
    });
  } catch (error) {
    console.error('Create Report Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create report',
      error: error.message
    });
  }
};

module.exports = {
  createReport
};
