const express = require('express');
const router = express.Router();
const {
  createListing,
  getListings,
  getListingById,
  getMyListings,
  updateListing,
  markAsSold,
  deleteListing
} = require('../controllers/listingController');
const { authenticate, authorize } = require('../middleware/auth');
const { uploadMultiple } = require('../middleware/upload');

// Public routes
router.get('/', getListings);
router.get('/:listing_id', getListingById);

// Protected routes
router.post('/', authenticate, authorize('farmer'), uploadMultiple, createListing);
router.get('/my/listings', authenticate, authorize('farmer'), getMyListings);
router.patch('/:listing_id', authenticate, updateListing);
router.patch('/:listing_id/sold', authenticate, markAsSold);
router.delete('/:listing_id', authenticate, deleteListing);

module.exports = router;

