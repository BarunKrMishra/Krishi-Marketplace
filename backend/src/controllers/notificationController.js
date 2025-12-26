const { Notification, Listing, User } = require('../models');

// Create notification
const createNotification = async (userId, type, title, message, relatedListingId = null, relatedUserId = null) => {
  try {
    // Convert string IDs to ObjectId if needed
    const userObjectId = typeof userId === 'string' ? userId : userId.toString();
    const listingObjectId = relatedListingId ? (typeof relatedListingId === 'string' ? relatedListingId : relatedListingId.toString()) : null;
    const relatedUserObjectId = relatedUserId ? (typeof relatedUserId === 'string' ? relatedUserId : relatedUserId.toString()) : null;

    const notification = await Notification.create({
      user_id: userObjectId,
      type,
      title,
      message,
      related_listing_id: listingObjectId,
      related_user_id: relatedUserObjectId
    });
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
    return null;
  }
};

// Get user notifications
const getUserNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20, unread_only = false } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = { user_id: req.user._id };
    if (unread_only === 'true') {
      query.is_read = false;
    }

    const [notifications, count, unreadCount] = await Promise.all([
      Notification.find(query)
        .populate('related_listing_id', 'crop_name')
        .populate('related_user_id', 'name')
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Notification.countDocuments(query),
      Notification.countDocuments({ user_id: req.user._id, is_read: false })
    ]);

    const transformedNotifications = notifications.map(notif => {
      const notifObj = {
        notification_id: notif._id.toString(),
        ...notif,
        listing: notif.related_listing_id ? {
          listing_id: notif.related_listing_id._id ? notif.related_listing_id._id.toString() : notif.related_listing_id.toString(),
          crop_name: notif.related_listing_id.crop_name
        } : null,
        relatedUser: notif.related_user_id ? {
          user_id: notif.related_user_id._id ? notif.related_user_id._id.toString() : notif.related_user_id.toString(),
          name: notif.related_user_id.name
        } : null
      };
      delete notifObj.related_listing_id;
      delete notifObj.related_user_id;
      delete notifObj._id;
      return notifObj;
    });

    res.json({
      success: true,
      data: {
        notifications: transformedNotifications,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / parseInt(limit)),
          unread: unreadCount
        }
      }
    });
  } catch (error) {
    console.error('Get Notifications Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notifications',
      error: error.message
    });
  }
};

// Mark notification as read
const markAsRead = async (req, res) => {
  try {
    const { notification_id } = req.params;

    const notification = await Notification.findById(notification_id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    if (notification.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    notification.is_read = true;
    notification.read_at = new Date();
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update notification',
      error: error.message
    });
  }
};

// Mark all as read
const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        user_id: req.user._id,
        is_read: false
      },
      {
        is_read: true,
        read_at: new Date()
      }
    );

    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update notifications',
      error: error.message
    });
  }
};

// Delete notification
const deleteNotification = async (req, res) => {
  try {
    const { notification_id } = req.params;

    const notification = await Notification.findById(notification_id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    if (notification.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    await Notification.findByIdAndDelete(notification_id);

    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete notification',
      error: error.message
    });
  }
};

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
};
