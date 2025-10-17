const supabaseService = require('../services/supabaseService');
const rekognitionService = require('../services/rekognitionService');
const logger = require('../utils/logger');

/**
 * Test upload with mock image data (for testing without Google Drive)
 */
const testUpload = async (req, res) => {
  try {
    logger.info('Starting test upload process');
    
    // Create a simple test image buffer (1x1 pixel PNG)
    const testImageBuffer = Buffer.from([
      0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
      0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, 0x00, 0x00, 0x00,
      0x0C, 0x49, 0x44, 0x41, 0x54, 0x08, 0xD7, 0x63, 0xF8, 0x00, 0x00, 0x00,
      0x01, 0x00, 0x01, 0x5C, 0xC2, 0x5D, 0xB4, 0x00, 0x00, 0x00, 0x00, 0x49,
      0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
    ]);
    
    const filename = `test-image-${Date.now()}.png`;
    
    // Analyze image
    const analysisData = await rekognitionService.analyzeImage(testImageBuffer, filename);
    
    // Upload to Supabase
    const supabaseResult = await supabaseService.uploadImageToSupabase(
      testImageBuffer, 
      filename
    );
    
    // Update metadata in Supabase
    await supabaseService.updateImageMetadata(supabaseResult.key, analysisData);
    
    const result = {
      id: supabaseResult.key,
      url: supabaseResult.url,
      filename: filename,
      metadata: analysisData
    };
    
    logger.info('Test upload completed successfully', { filename });
    
    res.status(200).json({
      success: true,
      message: 'Test upload completed successfully',
      uploadedCount: 1,
      images: [result]
    });
    
  } catch (error) {
    logger.error('Error in test upload', { error: error.message });
    res.status(500).json({ 
      success: false, 
      error: `Test upload failed: ${error.message}` 
    });
  }
};

module.exports = {
  testUpload
};