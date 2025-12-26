const { Analytics } = require('../models');

// Middleware to track page views automatically
const trackPageView = async (req, res, next) => {
  // Don't track health checks and static files
  if (req.path === '/health' || req.path.startsWith('/uploads') || req.path.startsWith('/api/analytics')) {
    return next();
  }

  // Track asynchronously (don't block request)
  setImmediate(async () => {
    try {
      await Analytics.create({
        event_type: 'page_view',
        user_id: req.user?.user_id || null,
        metadata: {
          path: req.path,
          method: req.method
        },
        ip_address: req.ip || req.connection.remoteAddress,
        user_agent: req.get('user-agent')
      });
    } catch (error) {
      // Silently fail - don't break the request
      console.error('Analytics tracking error:', error);
    }
  });

  next();
};

module.exports = {
  trackPageView
};

