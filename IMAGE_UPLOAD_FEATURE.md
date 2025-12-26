# Image Upload Feature Implementation

## Overview
Added comprehensive image upload functionality for farmers when creating product listings. Supports multiple images (up to 5) with preview, validation, and proper error handling.

## Features Implemented ✅

### 1. **Multiple Image Upload**
- Farmers can upload up to 5 images per listing
- Images are optional (not required)
- Support for JPG, PNG, WEBP formats
- Maximum file size: 5MB per image

### 2. **Frontend Features**
- **Image Preview:** Real-time preview of selected images before upload
- **Image Management:** Remove individual images before submission
- **Visual Feedback:** 
  - Image count indicator
  - Empty state with helpful message
  - Drag-and-drop ready UI
- **Validation:**
  - File type validation
  - File size validation
  - Maximum image count validation
  - User-friendly error messages

### 3. **Backend Features**
- **Multer Integration:** Handles multipart/form-data uploads
- **File Storage:** Saves images to `backend/uploads/` directory
- **Error Handling:** Comprehensive error handling for:
  - File size limits
  - File count limits
  - Invalid file types
  - Upload failures
- **Image Processing:** Processes multiple images and returns URLs
- **Static File Serving:** Images accessible via `/uploads/` endpoint

## Files Modified

### Backend
1. **`backend/src/routes/listings.js`**
   - Added `uploadMultiple` middleware to POST `/listings` route

2. **`backend/src/controllers/listingController.js`**
   - Updated `createListing` to process uploaded images
   - Handles both FormData (with files) and JSON (with image_urls)

3. **`backend/src/middleware/upload.js`**
   - Enhanced error handling for multer errors
   - Proper error messages for file size and count limits

4. **`backend/src/utils/imageService.js`**
   - Returns full URLs for uploaded images
   - Supports both development and production environments

5. **`backend/src/server.js`**
   - Serves static files from `uploads/` directory
   - Fixed path to use absolute path

### Frontend
1. **`frontend/src/pages/farmer/CreateListingPage.js`**
   - Complete rewrite with image upload UI
   - Added image preview functionality
   - Integrated StateDistrictSelector component
   - Enhanced form layout with Material-UI Grid
   - Image management (add/remove)

2. **`frontend/src/services/listingService.js`**
   - Updated `createListing` to handle FormData
   - Automatically sets Content-Type for multipart/form-data

3. **`frontend/src/services/api.js`**
   - Updated interceptor to not set Content-Type for FormData
   - Browser automatically sets boundary for multipart/form-data

## Technical Details

### Image Upload Flow
1. User selects images using file input
2. Frontend validates files (type, size, count)
3. Creates previews using FileReader API
4. On form submit, creates FormData with:
   - All form fields
   - Image files (as `images` array)
5. Backend receives FormData
6. Multer processes files and saves to disk
7. Image service processes files and returns URLs
8. URLs stored in listing's `image_urls` array
9. Listing created with image URLs

### Image Storage
- **Development:** Images stored in `backend/uploads/`
- **Production:** Ready for S3/Cloudinary integration (TODO)
- **URL Format:** `http://localhost:5000/uploads/filename.jpg`
- **Static Serving:** `/uploads/` endpoint serves files

### Validation Rules
- **File Types:** jpeg, jpg, png, webp only
- **File Size:** Maximum 5MB per image
- **File Count:** Maximum 5 images per listing
- **Required:** Images are optional (can create listing without images)

## UI Components

### Image Upload Section
- Upload button with cloud icon
- Image count chip showing selected images
- Grid layout for image previews (responsive)
- Individual remove buttons on each preview
- Empty state with helpful message
- Image numbering on previews

### Image Preview Cards
- Card-based layout
- 200px height with object-fit cover
- Delete button overlay (top-right)
- Image number badge (bottom-left)
- Hover effects for better UX

## Error Handling

### Frontend
- File type validation with user-friendly messages
- File size validation (shows which file is too large)
- Maximum count validation
- Network error handling

### Backend
- Multer error handling (file size, count limits)
- File type validation
- Storage error handling
- Proper HTTP status codes and error messages

## Usage Example

```javascript
// Frontend - Create listing with images
const formData = new FormData();
formData.append('crop_name', 'Tomatoes');
formData.append('quantity', '100');
formData.append('price_per_unit', '50');
// Add images
images.forEach(image => {
  formData.append('images', image);
});

await listingService.createListing(formData);
```

## Future Enhancements (Optional)

1. **Image Editing:**
   - Crop/resize images before upload
   - Image compression to reduce file size
   - Image rotation/flip

2. **Better Storage:**
   - Integrate with AWS S3 or Cloudinary
   - CDN for faster image delivery
   - Image optimization/thumbnails

3. **Image Gallery:**
   - Lightbox for viewing full-size images
   - Image carousel on listing detail page
   - Zoom functionality

4. **Edit Listing:**
   - Add/remove images when editing listing
   - Replace existing images
   - Reorder images

## Testing Checklist

- [x] Upload single image
- [x] Upload multiple images (up to 5)
- [x] Remove images before submission
- [x] Validation for file types
- [x] Validation for file sizes
- [x] Validation for maximum count
- [x] Image preview functionality
- [x] Images display correctly on listing detail page
- [x] Images display correctly on buyer dashboard
- [x] Error handling for upload failures
- [x] Create listing without images (optional)

## Notes

- Images are stored locally in development
- For production, integrate with cloud storage (S3/Cloudinary)
- Image URLs are stored as full URLs in database
- Frontend handles both full URLs and relative paths for backward compatibility
- Maximum 5 images per listing (configurable in `upload.js`)

All image upload functionality is now complete and ready for use! 🎉

