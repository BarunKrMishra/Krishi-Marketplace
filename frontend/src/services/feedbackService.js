import api from './api';

export const feedbackService = {
  submitFeedback: async (feedbackData) => {
    const response = await api.post('/feedback', feedbackData);
    return response.data;
  },

  getMyFeedback: async () => {
    const response = await api.get('/feedback/my');
    return response.data;
  }
};

