const { verifyToken } = require('../utils/jwt');
const { User } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      console.log('❌ Authentication failed: No token provided');
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const decoded = verifyToken(token);
    console.log('🔑 Token decoded:', { userId: decoded.userId });

    const user = await User.findById(decoded.userId);
    
    if (!user || !user.is_active) {
      console.log('❌ Authentication failed: Invalid or inactive user for userId', decoded.userId);
      return res.status(401).json({
        success: false,
        message: 'Invalid or inactive user'
      });
    }

    req.user = user;
    console.log('✅ User authenticated:', { role: user.role, userId: user._id.toString() });
    next();
  } catch (error) {
    console.error('❌ Authentication error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      console.log('❌ Authorization failed: No user in request (authentication missing)');
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const userRole = req.user.role;
    const hasPermission = roles.includes(userRole);
    console.log('🔐 Authorization check:', { userRole, requiredRoles: roles, hasPermission });

    if (!hasPermission) {
      console.log('❌ Insufficient permissions:', { userRole, requiredRoles: roles });
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }

    console.log('✅ Authorization granted');
    next();
  };
};

module.exports = {
  authenticate,
  authorize
};
