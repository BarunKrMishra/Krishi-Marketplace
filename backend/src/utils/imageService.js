// Image service for handling image uploads
// Stores image data directly in MongoDB as Base64 strings

const buildDataUri = (file) => {
  if (!file || !file.buffer) {
    throw new Error('Invalid file buffer');
  }
  const mimeType = file.mimetype || 'image/jpeg';
  const base64Data = file.buffer.toString('base64');
  return `data:${mimeType};base64,${base64Data}`;
};

// Process multiple images
const processImages = async (files) => {
  if (!files || files.length === 0) {
    console.log('⚠️ No files provided to processImages');
    return [];
  }

  console.log(`🔄 Processing ${files.length} file(s)...`);
  const imageDataUris = [];
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    try {
      if (!file.buffer) {
        console.error(`❌ File ${i + 1} has no buffer:`, file.originalname);
        continue;
      }
      
      const dataUri = buildDataUri(file);
      imageDataUris.push(dataUri);
      console.log(`✅ Processed image ${i + 1}/${files.length}: ${file.originalname} (${Math.round(file.buffer.length / 1024)}KB)`);
    } catch (error) {
      console.error(`❌ Error processing image ${i + 1}:`, error.message);
    }
  }

  console.log(`✅ Successfully processed ${imageDataUris.length}/${files.length} image(s)`);
  return imageDataUris;
};

module.exports = {
  processImages
};

