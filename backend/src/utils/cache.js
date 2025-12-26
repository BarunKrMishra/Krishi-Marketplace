const redis = require('redis');

let redisClient = null;

// Initialize Redis client
let redisInitAttempted = false;

const initRedis = async () => {
  // Only attempt once
  if (redisInitAttempted) return;
  redisInitAttempted = true;

  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    // Suppress error events - we'll handle connection failure in catch
    redisClient.on('error', () => {
      // Silently ignore - handled in catch block
    });

    await redisClient.connect();
    console.log('✅ Redis connected');
  } catch (error) {
    // Silently fail in development - Redis is optional
    redisClient = null;
    if (process.env.NODE_ENV === 'production') {
      console.error('Redis connection failed:', error);
      throw error;
    } else {
      // Only log once
      console.warn('⚠️  Redis not available - caching disabled (this is OK for development)');
    }
  }
};

// Get from cache
const get = async (key) => {
  if (!redisClient) return null;
  try {
    const value = await redisClient.get(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Redis GET error:', error);
    return null;
  }
};

// Set cache
const set = async (key, value, expiration = 3600) => {
  if (!redisClient) return false;
  try {
    await redisClient.setEx(key, expiration, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Redis SET error:', error);
    return false;
  }
};

// Delete from cache
const del = async (key) => {
  if (!redisClient) return false;
  try {
    await redisClient.del(key);
    return true;
  } catch (error) {
    console.error('Redis DEL error:', error);
    return false;
  }
};

// Clear cache by pattern
const clearPattern = async (pattern) => {
  if (!redisClient) return false;
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
    return true;
  } catch (error) {
    console.error('Redis CLEAR error:', error);
    return false;
  }
};

module.exports = {
  initRedis,
  get,
  set,
  del,
  clearPattern
};

