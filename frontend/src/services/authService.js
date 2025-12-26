import api from './api';
import axios from 'axios';

export const authService = {
  sendOTP: async (phoneNumber) => {
    const response = await api.post('/auth/send-otp', { phone_number: phoneNumber });
    return response.data;
  },

  verifyOTP: async (phoneNumber, otpCode, userData) => {
    const response = await api.post('/auth/verify-otp', {
      phone_number: phoneNumber,
      otp_code: otpCode,
      ...userData
    });
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('refreshToken', response.data.data.refreshToken);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    
    // Check if token is expired (basic check)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000; // Convert to milliseconds
      if (Date.now() >= exp) {
        // Token expired, try to refresh
        return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Validate token with backend
  validateToken: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        // Try to refresh if refresh token exists
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          return await this.refreshAuthToken();
        }
        return false;
      }

      // Check if token is expired
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const exp = payload.exp * 1000;
        if (Date.now() >= exp) {
          // Token expired, try to refresh
          return await this.refreshAuthToken();
        }
      } catch (e) {
        // Invalid token format, try to refresh
        return await this.refreshAuthToken();
      }

      const response = await api.get('/auth/me');
      if (response.data.success) {
        // Update user data if needed
        if (response.data.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.data.user));
        }
        return true;
      }
      return false;
    } catch (error) {
      // Token invalid, try to refresh
      if (error.response?.status === 401) {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          return await this.refreshAuthToken();
        }
        // No refresh token, clear everything
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
      }
      return false;
    }
  },

  // Refresh authentication token
  refreshAuthToken: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) return false;

      const response = await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/refresh-token`, {
        refreshToken
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('refreshToken', response.data.data.refreshToken);
        
        // Get updated user data using the new token
        try {
          const meResponse = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/me`, {
            headers: {
              Authorization: `Bearer ${response.data.data.token}`
            }
          });
          if (meResponse.data.success && meResponse.data.data.user) {
            localStorage.setItem('user', JSON.stringify(meResponse.data.data.user));
          }
        } catch (meError) {
          console.warn('Failed to fetch user data after refresh:', meError);
          // Continue anyway, user data might still be in localStorage
        }
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      // Refresh failed, clear everything
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      return false;
    }
  }
};

