import api from './api';

export const analyticsService = {
  trackEvent: async (eventType, metadata = {}) => {
    try {
      await api.post('/analytics/track', {
        event_type: eventType,
        ...metadata
      });
    } catch (error) {
      // Silently fail - don't break user experience
      console.error('Analytics tracking error:', error);
    }
  },

  trackListingView: async (listingId) => {
    await analyticsService.trackEvent('listing_view', { listing_id: listingId });
  },

  trackSearch: async (searchTerm, filters = {}) => {
    await analyticsService.trackEvent('search_performed', {
      search_term: searchTerm,
      filters
    });
  }
};

