const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateUserProfile
} = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');

// Put /me routes BEFORE /:user_id to avoid route conflict
router.get('/me', authenticate, getUserProfile);
router.patch('/me', authenticate, updateUserProfile);
router.get('/:user_id', getUserProfile);
router.patch('/:user_id', authenticate, updateUserProfile);

module.exports = router;

