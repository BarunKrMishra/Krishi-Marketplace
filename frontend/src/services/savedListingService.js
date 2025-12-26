import api from './api';

export const savedListingService = {
  getSavedListings: async () => {
    const response = await api.get('/saved-listings');
    return response.data;
  },

  saveListing: async (listingId) => {
    const response = await api.post('/saved-listings', { listing_id: listingId });
    return response.data;
  },

  unsaveListing: async (listingId) => {
    const response = await api.delete(`/saved-listings/${listingId}`);
    return response.data;
  }
};

