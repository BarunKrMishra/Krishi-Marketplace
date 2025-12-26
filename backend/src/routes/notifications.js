const express = require('express');
const router = express.Router();
const {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
} = require('../controllers/notificationController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', getUserNotifications);
router.patch('/:notification_id/read', markAsRead);
router.patch('/read-all', markAllAsRead);
router.delete('/:notification_id', deleteNotification);

module.exports = router;

