import api from './api';

export const listingService = {
  getListings: async (filters = {}) => {
    // Remove empty filters
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
    );
    const params = new URLSearchParams(cleanFilters);
    const url = `/listings${params.toString() ? `?${params}` : ''}`;
    console.log('🌐 Calling API:', url);
    const response = await api.get(url);
    console.log('📥 API Response received:', response.status, response.statusText);
    return response.data;
  },

  getListingById: async (listingId) => {
    const response = await api.get(`/listings/${listingId}`);
    return response.data;
  },

  createListing: async (listingData) => {
    // Check if listingData is FormData (for image uploads)
    const isFormData = listingData instanceof FormData;
    
    const config = isFormData ? {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    } : {};

    const response = await api.post('/listings', listingData, config);
    return response.data;
  },

  updateListing: async (listingId, listingData) => {
    const response = await api.patch(`/listings/${listingId}`, listingData);
    return response.data;
  },

  deleteListing: async (listingId) => {
    const response = await api.delete(`/listings/${listingId}`);
    return response.data;
  },

  markAsSold: async (listingId) => {
    const response = await api.patch(`/listings/${listingId}/sold`);
    return response.data;
  },

  getMyListings: async () => {
    const response = await api.get('/listings/my/listings');
    return response.data;
  }
};

