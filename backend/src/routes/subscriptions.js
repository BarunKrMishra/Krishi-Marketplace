const express = require('express');
const router = express.Router();
const {
  getUserSubscription,
  createSubscription
} = require('../controllers/subscriptionController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', getUserSubscription);
router.post('/', createSubscription);

module.exports = router;

