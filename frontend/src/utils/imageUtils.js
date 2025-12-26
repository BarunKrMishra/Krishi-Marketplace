/**
 * Utility functions for handling image URLs
 */

const API_BASE_URL = process.env.REACT_APP_API_URL 
  ? process.env.REACT_APP_API_URL.replace('/api', '') 
  : 'http://localhost:5000';

/**
 * Get full image URL from relative or absolute URL
 * @param {string} imageUrl - The image URL (can be relative or absolute)
 * @returns {string} - Full URL to the image
 */
export const getImageUrl = (imageUrl) => {
  if (!imageUrl) return null;
  
  // If already a full URL (starts with http://, https://, or data:), return as is
  if (
    imageUrl.startsWith('http://') ||
    imageUrl.startsWith('https://') ||
    imageUrl.startsWith('data:')
  ) {
    return imageUrl;
  }
  
  // If relative URL (starts with /), prepend API base URL
  if (imageUrl.startsWith('/')) {
    return `${API_BASE_URL}${imageUrl}`;
  }
  
  // Otherwise, assume it's a relative path and prepend /uploads/
  return `${API_BASE_URL}/uploads/${imageUrl}`;
};

/**
 * Get the first image URL from an array of image URLs
 * @param {string[]} imageUrls - Array of image URLs
 * @returns {string|null} - First image URL or null
 */
export const getFirstImageUrl = (imageUrls) => {
  if (!imageUrls || !Array.isArray(imageUrls) || imageUrls.length === 0) {
    return null;
  }
  return getImageUrl(imageUrls[0]);
};

