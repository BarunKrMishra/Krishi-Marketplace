const express = require('express');
const router = express.Router();
const {
  getPriceTrends,
  getMarketInsights
} = require('../controllers/priceInsightsController');
const { authenticate } = require('../middleware/auth');

router.get('/price-trends', authenticate, getPriceTrends);
router.get('/market-insights', authenticate, getMarketInsights);

module.exports = router;

