const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  approveListing,
  rejectListing,
  getAllListings,
  getAllReports,
  updateReportStatus,
  getAllUsers,
  updateUserStatus
} = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/listings', getAllListings);
router.patch('/listings/:listing_id/approve', approveListing);
router.patch('/listings/:listing_id/reject', rejectListing);
router.get('/reports', getAllReports);
router.patch('/reports/:report_id/status', updateReportStatus);
router.get('/users', getAllUsers);
router.patch('/users/:user_id/status', updateUserStatus);

module.exports = router;

