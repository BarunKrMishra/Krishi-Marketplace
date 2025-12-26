const { Message, Listing, User } = require('../models');
const { createNotification } = require('./notificationController');

// Send message
const sendMessage = async (req, res) => {
  try {
    const { listing_id, receiver_id, message_content } = req.body;

    if (!receiver_id || !message_content) {
      return res.status(400).json({
        success: false,
        message: 'Receiver ID and message content are required'
      });
    }

    // Verify listing exists if provided
    if (listing_id) {
      const listing = await Listing.findById(listing_id);
      if (!listing) {
        return res.status(404).json({
          success: false,
          message: 'Listing not found'
        });
      }
    }

    // Validate receiver_id format (MongoDB ObjectId)
    if (!receiver_id || typeof receiver_id !== 'string' || !require('mongoose').Types.ObjectId.isValid(receiver_id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid receiver ID format'
      });
    }

    // Verify receiver exists
    const receiver = await User.findById(receiver_id);
    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: 'Receiver not found'
      });
    }

    // Don't allow sending message to self
    if (receiver_id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot send message to yourself'
      });
    }

    const message = await Message.create({
      listing_id: listing_id || null,
      sender_id: req.user._id,
      receiver_id,
      message_content
    });

    // Fetch with relations
    const messageWithDetails = await Message.findById(message._id)
      .populate('sender_id', 'name phone_number')
      .populate('receiver_id', 'name phone_number')
      .populate('listing_id', 'crop_name')
      .lean();

    // Transform message
    const transformedMessage = {
      message_id: messageWithDetails._id.toString(),
      ...messageWithDetails,
      sender: messageWithDetails.sender_id ? {
        user_id: messageWithDetails.sender_id._id ? messageWithDetails.sender_id._id.toString() : messageWithDetails.sender_id.toString(),
        name: messageWithDetails.sender_id.name,
        phone_number: messageWithDetails.sender_id.phone_number
      } : null,
      receiver: messageWithDetails.receiver_id ? {
        user_id: messageWithDetails.receiver_id._id ? messageWithDetails.receiver_id._id.toString() : messageWithDetails.receiver_id.toString(),
        name: messageWithDetails.receiver_id.name,
        phone_number: messageWithDetails.receiver_id.phone_number
      } : null,
      listing: messageWithDetails.listing_id ? {
        listing_id: messageWithDetails.listing_id._id ? messageWithDetails.listing_id._id.toString() : messageWithDetails.listing_id.toString(),
        crop_name: messageWithDetails.listing_id.crop_name
      } : null
    };
    delete transformedMessage.sender_id;
    delete transformedMessage.receiver_id;
    delete transformedMessage.listing_id;
    delete transformedMessage._id;

    // Create notification for receiver
    await createNotification(
      receiver_id,
      'new_message',
      'New Message',
      `You have a new message from ${req.user.name}`,
      listing_id,
      req.user._id.toString()
    );

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: { message: transformedMessage }
    });
  } catch (error) {
    console.error('Send Message Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
      error: error.message
    });
  }
};

// Get conversations
const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all messages where user is sender or receiver
    const messages = await Message.find({
      $or: [
        { sender_id: userId },
        { receiver_id: userId }
      ]
    })
      .populate('sender_id', 'name phone_number profile_image_url')
      .populate('receiver_id', 'name phone_number profile_image_url')
      .populate('listing_id', 'crop_name')
      .sort({ created_at: -1 })
      .lean();

    // Group by conversation partner
    const conversationMap = new Map();

    messages.forEach(msg => {
      const partnerId = msg.sender_id._id ? msg.sender_id._id.toString() : msg.sender_id.toString();
      const currentSenderId = msg.sender_id._id ? msg.sender_id._id.toString() : msg.sender_id.toString();
      const currentReceiverId = msg.receiver_id._id ? msg.receiver_id._id.toString() : msg.receiver_id.toString();
      const isCurrentUserSender = currentSenderId === userId.toString();
      const partnerIdToUse = isCurrentUserSender ? currentReceiverId : currentSenderId;
      const partner = isCurrentUserSender ? msg.receiver_id : msg.sender_id;

      if (!conversationMap.has(partnerIdToUse)) {
        conversationMap.set(partnerIdToUse, {
          partner: {
            user_id: partner._id ? partner._id.toString() : partner.toString(),
            name: partner.name,
            phone_number: partner.phone_number,
            profile_image_url: partner.profile_image_url
          },
          lastMessage: {
            message_id: msg._id.toString(),
            message_content: msg.message_content,
            created_at: msg.created_at,
            is_read: msg.is_read,
            listing: msg.listing_id ? {
              listing_id: msg.listing_id._id ? msg.listing_id._id.toString() : msg.listing_id.toString(),
              crop_name: msg.listing_id.crop_name
            } : null
          },
          unreadCount: 0,
          messages: []
        });
      }

      const conv = conversationMap.get(partnerIdToUse);
      if (!isCurrentUserSender && !msg.is_read) {
        conv.unreadCount++;
      }
      conv.messages.push({
        message_id: msg._id.toString(),
        message_content: msg.message_content,
        created_at: msg.created_at,
        is_read: msg.is_read,
        sender: {
          user_id: msg.sender_id._id ? msg.sender_id._id.toString() : msg.sender_id.toString(),
          name: msg.sender_id.name,
          phone_number: msg.sender_id.phone_number
        },
        receiver: {
          user_id: msg.receiver_id._id ? msg.receiver_id._id.toString() : msg.receiver_id.toString(),
          name: msg.receiver_id.name,
          phone_number: msg.receiver_id.phone_number
        },
        listing: msg.listing_id ? {
          listing_id: msg.listing_id._id ? msg.listing_id._id.toString() : msg.listing_id.toString(),
          crop_name: msg.listing_id.crop_name
        } : null
      });
    });

    // Convert to array and sort by last message time
    const conversationList = Array.from(conversationMap.values())
      .sort((a, b) => new Date(b.lastMessage.created_at) - new Date(a.lastMessage.created_at));

    res.json({
      success: true,
      data: { conversations: conversationList }
    });
  } catch (error) {
    console.error('Get Conversations Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch conversations',
      error: error.message
    });
  }
};

// Get messages with a specific user
const getMessages = async (req, res) => {
  try {
    const { user_id } = req.params;
    const currentUserId = req.user._id;

    // Validate user_id format (MongoDB ObjectId)
    if (!user_id || !require('mongoose').Types.ObjectId.isValid(user_id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format'
      });
    }

    const messages = await Message.find({
      $or: [
        { sender_id: currentUserId, receiver_id: user_id },
        { sender_id: user_id, receiver_id: currentUserId }
      ]
    })
      .populate('sender_id', 'name phone_number profile_image_url')
      .populate('receiver_id', 'name phone_number profile_image_url')
      .populate('listing_id', 'crop_name')
      .sort({ created_at: 1 })
      .lean();

    // Mark messages as read
    await Message.updateMany(
      {
        sender_id: user_id,
        receiver_id: currentUserId,
        is_read: false
      },
      {
        is_read: true
      }
    );

    // Transform messages
    const transformedMessages = messages.map(msg => {
      const msgObj = {
        message_id: msg._id.toString(),
        ...msg,
        sender: msg.sender_id ? {
          user_id: msg.sender_id._id ? msg.sender_id._id.toString() : msg.sender_id.toString(),
          name: msg.sender_id.name,
          phone_number: msg.sender_id.phone_number,
          profile_image_url: msg.sender_id.profile_image_url
        } : null,
        receiver: msg.receiver_id ? {
          user_id: msg.receiver_id._id ? msg.receiver_id._id.toString() : msg.receiver_id.toString(),
          name: msg.receiver_id.name,
          phone_number: msg.receiver_id.phone_number,
          profile_image_url: msg.receiver_id.profile_image_url
        } : null,
        listing: msg.listing_id ? {
          listing_id: msg.listing_id._id ? msg.listing_id._id.toString() : msg.listing_id.toString(),
          crop_name: msg.listing_id.crop_name
        } : null
      };
      delete msgObj.sender_id;
      delete msgObj.receiver_id;
      delete msgObj.listing_id;
      delete msgObj._id;
      return msgObj;
    });

    res.json({
      success: true,
      data: { messages: transformedMessages }
    });
  } catch (error) {
    console.error('Get Messages Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
      error: error.message
    });
  }
};

// Mark message as read
const markAsRead = async (req, res) => {
  try {
    const { message_id } = req.params;

    const message = await Message.findById(message_id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    if (message.receiver_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    message.is_read = true;
    await message.save();

    res.json({
      success: true,
      message: 'Message marked as read'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update message',
      error: error.message
    });
  }
};

module.exports = {
  sendMessage,
  getConversations,
  getMessages,
  markAsRead
};
