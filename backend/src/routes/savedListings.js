const express = require('express');
const router = express.Router();
const {
  saveListing,
  unsaveListing,
  getSavedListings
} = require('../controllers/savedListingController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.post('/', saveListing);
router.get('/', getSavedListings);
router.delete('/:listing_id', unsaveListing);

module.exports = router;

