const { Message } = require('../models');
const logger = require('./logger');

/**
 * Delete messages older than 3 days
 * This helps reduce database storage costs
 */
const cleanupOldMessages = async () => {
  try {
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

    const result = await Message.deleteMany({
      created_at: { $lt: threeDaysAgo }
    });

    if (result.deletedCount > 0) {
      logger.info(`🧹 Cleaned up ${result.deletedCount} messages older than 3 days`);
    }

    return {
      success: true,
      deletedCount: result.deletedCount
    };
  } catch (error) {
    logger.error('Error cleaning up old messages:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

/**
 * Start scheduled cleanup job
 * Runs every 24 hours
 */
const startCleanupScheduler = () => {
  // Run cleanup immediately on startup
  cleanupOldMessages();

  // Then run every 24 hours
  const interval = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  setInterval(() => {
    cleanupOldMessages();
  }, interval);

  logger.info('📅 Message cleanup scheduler started (runs every 24 hours)');
};

module.exports = {
  cleanupOldMessages,
  startCleanupScheduler
};

