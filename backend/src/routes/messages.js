const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getConversations,
  getMessages,
  markAsRead
} = require('../controllers/messageController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.post('/', sendMessage);
router.get('/conversations', getConversations);
router.get('/:user_id', getMessages);
router.patch('/:message_id/read', markAsRead);

module.exports = router;

