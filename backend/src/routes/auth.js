const express = require('express');
const router = express.Router();
const {
  sendOTPController,
  verifyOTPController,
  getMe,
  refreshToken
} = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

router.post('/send-otp', sendOTPController);
router.post('/verify-otp', verifyOTPController);
router.get('/me', authenticate, getMe);
router.post('/refresh-token', refreshToken);

module.exports = router;

