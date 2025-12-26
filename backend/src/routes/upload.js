const express = require('express');
const router = express.Router();
const { uploadMultiple } = require('../middleware/upload');
const { processImages } = require('../utils/imageService');
const { authenticate } = require('../middleware/auth');

// Upload images
router.post('/images', authenticate, uploadMultiple, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded'
      });
    }

    const imageUrls = await processImages(req.files);

    res.json({
      success: true,
      message: 'Images uploaded successfully',
      data: {
        imageUrls
      }
    });
  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload images',
      error: error.message
    });
  }
});

module.exports = router;

