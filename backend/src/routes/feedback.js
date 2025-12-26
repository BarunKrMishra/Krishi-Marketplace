const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getAllFeedback,
  getUserFeedback,
  updateFeedbackStatus
} = require('../controllers/feedbackController');
const { authenticate, authorize } = require('../middleware/auth');

// Submit feedback (optional auth)
router.post('/', submitFeedback);

// Get user's feedback
router.get('/my', authenticate, getUserFeedback);

// Admin routes
router.get('/all', authenticate, authorize('admin'), getAllFeedback);
router.patch('/:feedback_id/status', authenticate, authorize('admin'), updateFeedbackStatus);

module.exports = router;

