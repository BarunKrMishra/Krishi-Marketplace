const { User, OtpVerification } = require('../models');
const { generateOTP, sendOTP } = require('../utils/otpService');
const { generateToken, generateRefreshToken } = require('../utils/jwt');

// Send OTP
const sendOTPController = async (req, res) => {
  try {
    console.log('📱 Send OTP Request:', { phone_number: req.body.phone_number });
    
    const { phone_number } = req.body;

    // Validate phone number
    if (!phone_number) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required'
      });
    }

    const cleanPhone = phone_number.toString().trim().replace(/\D/g, '');
    
    if (!cleanPhone || cleanPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: 'Valid 10-digit phone number is required'
      });
    }

    console.log('✅ Phone number validated:', cleanPhone);

    // Rate limiting: Check if OTP was sent recently (within last 60 seconds)
    try {
      const recentOTP = await OtpVerification.findOne({
        phone_number: cleanPhone,
        created_at: { $gte: new Date(Date.now() - 60 * 1000) }
      }).sort({ created_at: -1 });

      if (recentOTP) {
        console.log('⏱️ Rate limit: OTP sent recently for', cleanPhone);
        return res.status(429).json({
          success: false,
          message: 'Please wait before requesting another OTP. Try again in a minute.',
          retryAfter: 60
        });
      }
    } catch (rateLimitError) {
      console.error('Rate limit check error (non-critical):', rateLimitError.message);
      // Continue anyway, don't block OTP sending
    }

    // Generate and send OTP with retry logic
    let otpCode;
    try {
      console.log('🔄 Generating OTP for', cleanPhone);
      otpCode = await sendOTP(cleanPhone);
      console.log('✅ OTP generated:', otpCode);
    } catch (otpError) {
      console.error('❌ OTP Generation Error:', otpError);
      return res.status(500).json({
        success: false,
        message: 'Failed to generate OTP. Please try again.',
        error: otpError.message
      });
    }

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Delete old OTPs for this phone number (best effort, but wait to avoid race)
    try {
      await OtpVerification.deleteMany({ phone_number: cleanPhone });
    } catch (err) {
      console.warn('Failed to delete old OTPs (non-critical):', err.message);
    }

    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.error('❌ MongoDB not connected. State:', mongoose.connection.readyState);
      return res.status(503).json({
        success: false,
        message: 'Database connection not available. Please try again in a moment.',
        error: 'MongoDB not connected'
      });
    }

    // Save new OTP
    try {
      console.log('💾 Saving OTP to database...');
      const otpRecord = await OtpVerification.create({
        phone_number: cleanPhone,
        otp_code: otpCode,
        expires_at: expiresAt
      });
      console.log('✅ OTP saved successfully:', otpRecord._id);
    } catch (dbError) {
      console.error('❌ Database Error saving OTP:', dbError);
      console.error('Error details:', {
        name: dbError.name,
        message: dbError.message,
        code: dbError.code,
        keyPattern: dbError.keyPattern,
        keyValue: dbError.keyValue,
        stack: dbError.stack
      });
      
      // Handle duplicate key error (shouldn't happen but just in case)
      if (dbError.code === 11000) {
        console.warn('Duplicate OTP entry (non-critical), continuing...');
        // Continue anyway, OTP was generated successfully
      } else {
        return res.status(500).json({
          success: false,
          message: 'Failed to save OTP. Please try again.',
          error: dbError.message || 'Database error'
        });
      }
    }

    console.log('✅ OTP sent successfully to', cleanPhone);
    res.json({
      success: true,
      message: 'OTP sent successfully',
      // In development, return OTP for testing
      ...(process.env.NODE_ENV === 'development' && { otp: otpCode })
    });
  } catch (error) {
    console.error('❌ Send OTP Error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP. Please try again later.',
      error: error.message || 'Unknown error'
    });
  }
};

// Verify OTP and Login/Register
const verifyOTPController = async (req, res) => {
  try {
    console.log('🔐 Verify OTP Request:', { phone_number: req.body.phone_number, otp_code: req.body.otp_code });
    
    const { phone_number, otp_code, name, role, location_state, location_district } = req.body;

    if (!phone_number || !otp_code) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and OTP are required'
      });
    }

    // Normalize phone number (same as in sendOTP)
    const cleanPhone = phone_number.toString().trim().replace(/\D/g, '');
    
    if (!cleanPhone || cleanPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: 'Valid 10-digit phone number is required'
      });
    }

    console.log('✅ Phone number normalized:', cleanPhone);
    console.log('🔍 Searching for OTP with:', { phone_number: cleanPhone, otp_code });

    const normalizedOtp = otp_code.toString().trim();

    // Find latest OTP record for this phone (more robust than filtering by expiry)
    let otpRecord = await OtpVerification.findOne({
      phone_number: cleanPhone
    }).sort({ created_at: -1 });

    console.log('Latest OTP record found:', otpRecord ? 'Yes' : 'No');
    if (otpRecord) {
      console.log('OTP record details:', {
        phone_number: otpRecord.phone_number,
        otp_code: otpRecord.otp_code,
        is_verified: otpRecord.is_verified,
        expires_at: otpRecord.expires_at,
        created_at: otpRecord.created_at
      });
    }

    if (!otpRecord) {
      console.log('No OTP record found for phone:', cleanPhone);
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired OTP. Please request a new OTP.'
      });
    }

    const fallbackExpiry = otpRecord.created_at
      ? new Date(new Date(otpRecord.created_at).getTime() + 10 * 60 * 1000)
      : null;
    const expiresAt = otpRecord.expires_at || fallbackExpiry;
    if (expiresAt && expiresAt <= new Date()) {
      console.log('OTP expired at:', expiresAt);
      return res.status(400).json({
        success: false,
        message: 'OTP has expired. Please request a new OTP.'
      });
    }

    if (otpRecord.otp_code !== normalizedOtp) {
      console.log('OTP code mismatch. Expected:', otpRecord.otp_code, 'Got:', normalizedOtp);
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP code. Please check and try again.'
      });
    }

    // Check if OTP was already verified
    const isNewVerification = !otpRecord.is_verified;
    
    // Mark OTP as verified if this is a new verification
    if (isNewVerification) {
      otpRecord.is_verified = true;
      await otpRecord.save();
    }
    
    // If OTP was already verified and no user exists, allow registration completion
    if (!isNewVerification) {
      const existingUser = await User.findOne({ phone_number: cleanPhone });
      if (!existingUser && (!name || !role)) {
        // OTP already verified, but user needs to complete registration
        return res.json({
          success: true,
          message: 'OTP already verified. Please complete registration.',
          requiresRegistration: true,
          data: {
            phone_number: cleanPhone,
            otp_verified: true
          }
        });
      }
    }

    // Find or create user
    let user = await User.findOne({ phone_number: cleanPhone });

    // Special handling for admin phone number (9999999999)
    const isAdminPhone = cleanPhone === '9999999999';
    
    if (!user) {
      // New user - check if registration data is provided
      if (!name || !role) {
        // If it's admin phone, auto-set as admin
        if (isAdminPhone) {
          user = await User.create({
            name: name || 'Admin User',
            phone_number: cleanPhone,
            role: 'admin',
            email: 'admin@krishi.com',
            location_state,
            location_district,
            is_verified: true,
            is_active: true
          });
        } else {
          // OTP is valid but user needs to complete registration
          return res.json({
            success: true,
            message: 'OTP verified. Please complete registration.',
            requiresRegistration: true,
            data: {
              phone_number: cleanPhone,
              otp_verified: true
            }
          });
        }
      } else {
        // Validate role (admin can only be set for admin phone)
        if (role === 'admin' && !isAdminPhone) {
          return res.status(400).json({
            success: false,
            message: 'Admin role can only be assigned to admin phone number'
          });
        }

        // If admin phone, force admin role
        const finalRole = isAdminPhone ? 'admin' : role;
        
        if (!['farmer', 'buyer', 'admin'].includes(finalRole)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid role. Must be farmer, buyer, or admin'
          });
        }

        // Create new user with provided data
        user = await User.create({
          name,
          phone_number: cleanPhone,
          role: finalRole,
          email: finalRole === 'admin' ? 'admin@krishi.com' : null,
          location_state,
          location_district,
          is_verified: true,
          is_active: true
        });
      }
    } else {
      // Existing user - update if new data provided
      if (name) user.name = name;
      if (location_state) user.location_state = location_state;
      if (location_district) user.location_district = location_district;
      user.is_verified = true;
      
      // If admin phone, ensure user is admin
      if (isAdminPhone && user.role !== 'admin') {
        console.log('⚠️ Admin phone used but user is not admin. Updating to admin...');
        user.role = 'admin';
        user.is_active = true;
      }
      
      await user.save();
    }

    // Generate tokens (use _id for MongoDB)
    const token = generateToken({ userId: user._id.toString(), role: user.role });
    const refreshToken = generateRefreshToken({ userId: user._id.toString() });

    res.json({
      success: true,
      message: 'OTP verified successfully',
      data: {
        user: {
          user_id: user._id.toString(),
          name: user.name,
          role: user.role,
          phone_number: user.phone_number,
          email: user.email,
          location_state: user.location_state,
          location_district: user.location_district,
          is_verified: user.is_verified,
          is_active: user.is_active
        },
        token,
        refreshToken
      }
    });
  } catch (error) {
    console.error('Verify OTP Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify OTP',
      error: error.message
    });
  }
};

// Get current user
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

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
          profile_image_url: user.profile_image_url,
          is_verified: user.is_verified,
          is_active: user.is_active
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get user',
      error: error.message
    });
  }
};

// Refresh token
const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required'
      });
    }

    const { verifyRefreshToken } = require('../utils/jwt');
    const decoded = verifyRefreshToken(refreshToken);
    
    const user = await User.findById(decoded.userId);
    if (!user || !user.is_active) {
      return res.status(401).json({
        success: false,
        message: 'Invalid user'
      });
    }

    const newToken = generateToken({ userId: user._id.toString(), role: user.role });
    const newRefreshToken = generateRefreshToken({ userId: user._id.toString() });

    res.json({
      success: true,
      data: {
        token: newToken,
        refreshToken: newRefreshToken
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid refresh token'
    });
  }
};

module.exports = {
  sendOTPController,
  verifyOTPController,
  getMe,
  refreshToken
};
