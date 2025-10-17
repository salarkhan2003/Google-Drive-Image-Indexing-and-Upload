// Use mock service if Google Drive credentials are not properly configured
const driveService = process.env.GOOGLE_CLIENT_EMAIL && 
                   process.env.GOOGLE_PRIVATE_KEY && 
                   !process.env.GOOGLE_PRIVATE_KEY.includes('YOUR_PRIVATE_KEY_HERE')
  ? require('../services/driveService')
  : require('../services/mockDriveService');
const imageProcessor = require('../services/imageProcessor');
const rekognitionService = require('../services/rekognitionService');
const supabaseService = require('../services/supabaseService');
const logger = require('../utils/logger');

/**
 * Upload images from Google Drive link
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const uploadFromDrive = async (req, res) => {
  try {
    const { driveLink } = req.body;
    
    // Validate drive link format
    if (!driveLink || !driveLink.includes('drive.google.com/drive/folders/')) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid Google Drive folder link format' 
      });
    }

    logger.info('Starting upload process from Google Drive', { driveLink });
    
    // Extract folder ID from link (handle different URL formats)
    let folderId = driveLink.split('/').pop();
    
    // Clean up folder ID (remove query parameters)
    if (folderId.includes('?')) {
      folderId = folderId.split('?')[0];
    }
    
    // Handle different Google Drive URL formats
    if (driveLink.includes('/folders/')) {
      const match = driveLink.match(/\/folders\/([a-zA-Z0-9_-]+)/);
      if (match) {
        folderId = match[1];
      }
    }
    
    logger.info('Extracted folder ID', { folderId });
    
    // Get all images from the Drive folder
    let images;
    try {
      images = await driveService.getImagesFromFolder(folderId);
    } catch (driveError) {
      logger.error('Google Drive access error', { error: driveError.message, folderId });
      
      // Provide helpful error messages based on the error type
      if (driveError.message.includes('permission') || driveError.message.includes('access')) {
        return res.status(403).json({ 
          success: false, 
          error: 'Unable to access Google Drive folder. Please ensure the folder is publicly accessible with "Anyone with the link can view" permission.' 
        });
      }
      
      if (driveError.message.includes('not found')) {
        return res.status(404).json({ 
          success: false, 
          error: 'Google Drive folder not found. Please check the folder ID and ensure the link is correct.' 
        });
      }
      
      return res.status(500).json({ 
        success: false, 
        error: `Google Drive error: ${driveError.message}` 
      });
    }
    
    if (images.length === 0) {
      return res.status(404).json({ 
        success: false, 
        error: 'No images found in the provided Google Drive folder. Please ensure the folder contains image files (.jpg, .png, .gif, .webp).' 
      });
    }

    const processedImages = [];
    
    // Process each image
    for (let i = 0; i < images.length; i++) {
      try {
        const image = images[i];
        logger.info(`Processing image ${i + 1}/${images.length}`, { 
          filename: image.name, 
          id: image.id 
        });
        
        // Download image from Drive
        const imageBuffer = await driveService.downloadImage(image.id);
        
        // Compress image
        const compressedImageBuffer = await imageProcessor.compressImage(imageBuffer);
        
        // Analyze image
        const analysisData = await rekognitionService.analyzeImage(compressedImageBuffer, image.name);
        
        // Upload to Supabase
        const supabaseResult = await supabaseService.uploadImageToSupabase(
          compressedImageBuffer, 
          image.name
        );
        
        // Update metadata in Supabase
        await supabaseService.updateImageMetadata(supabaseResult.key, analysisData);
        
        processedImages.push({
          id: supabaseResult.key,
          url: supabaseResult.url,
          filename: image.name,
          metadata: analysisData
        });
        
        logger.info(`Successfully processed image ${i + 1}/${images.length}`, { 
          filename: image.name, 
          supabaseKey: supabaseResult.key 
        });
      } catch (error) {
        logger.error(`Error processing image ${images[i].name}`, { 
          error: error.message, 
          image: images[i] 
        });
        // Continue with other images even if one fails
      }
    }
    
    res.status(200).json({
      success: true,
      uploadedCount: processedImages.length,
      images: processedImages
    });
    
  } catch (error) {
    logger.error('Error in uploadFromDrive controller', { error: error.message });
    res.status(500).json({ 
      success: false, 
      error: 'An error occurred while processing the images' 
    });
  }
};

module.exports = {
  uploadFromDrive
};