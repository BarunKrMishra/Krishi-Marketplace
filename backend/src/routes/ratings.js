const express = require('express');
const router = express.Router();
const {
  submitRating,
  getUserRatings
} = require('../controllers/ratingController');
const { authenticate } = require('../middleware/auth');

router.post('/', authenticate, submitRating);
router.get('/user/:user_id', getUserRatings);

module.exports = router;

