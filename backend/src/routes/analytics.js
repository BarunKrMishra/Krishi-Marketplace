const express = require('express');
const router = express.Router();
const {
  trackEvent,
  getDashboardAnalytics,
  getUserAnalytics
} = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middleware/auth');

// Track event (optional auth for anonymous tracking)
router.post('/track', trackEvent);

// Get user analytics
router.get('/user', authenticate, getUserAnalytics);

// Get dashboard analytics (admin only)
router.get('/dashboard', authenticate, authorize('admin'), getDashboardAnalytics);

module.exports = router;

