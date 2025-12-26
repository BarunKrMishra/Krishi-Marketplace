const { User } = require('../models');

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const { user_id } = req.params;
    const userId = user_id || req.user._id.toString();

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        user: {
          user_id: user._id.toString(),
          name: user.name,
          role: user.role,
          phone_number: user.phone_number,
          email: user.email,
          location_state: user.location_state,
          location_district: user.location_district,
          location_pincode: user.location_pincode,
          profile_image_url: user.profile_image_url,
          is_verified: user.is_verified,
          is_active: user.is_active
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user',
      error: error.message
    });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  try {
    const { user_id } = req.params;
    const userId = user_id || req.user._id.toString();

    // Only allow users to update their own profile (unless admin)
    if (userId !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this profile'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const updateData = {};
    const allowedFields = [
      'name', 'email', 'location_state', 'location_district',
      'location_pincode', 'profile_image_url'
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    Object.assign(user, updateData);
    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: {
          user_id: user._id.toString(),
          name: user.name,
          role: user.role,
          phone_number: user.phone_number,
          email: user.email,
          location_state: user.location_state,
          location_district: user.location_district,
          location_pincode: user.location_pincode,
          profile_image_url: user.profile_image_url,
          is_verified: user.is_verified,
          is_active: user.is_active
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message
    });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile
};
