const express = require('express');
const router = express.Router();
const {
  createPaymentOrder,
  verifyPayment,
  getUserTransactions
} = require('../controllers/paymentController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.post('/create-order', createPaymentOrder);
router.post('/verify', verifyPayment);
router.get('/transactions', getUserTransactions);

module.exports = router;

