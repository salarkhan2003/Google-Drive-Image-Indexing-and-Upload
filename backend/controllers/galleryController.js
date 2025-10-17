const supabaseService = require('../services/supabaseService');
const logger = require('../utils/logger');

/**
 * Get all processed images from Supabase
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getImages = async (req, res) => {
  try {
    logger.info('Fetching all images from Supabase');
    const images = await supabaseService.getAllImagesFromSupabase();
    res.status(200).json({
      success: true,
      images: images
    });
  } catch (error) {
    logger.error('Error fetching images from Supabase', { error: error.message });
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch images' 
    });
  }
};

/**
 * Get metadata for a specific image
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getImageMetadata = async (req, res) => {
  try {
    const { id } = req.params;
    logger.info('Fetching image metadata from Supabase', { imageId: id });
    const metadata = await supabaseService.getImageMetadata(id);
    res.status(200).json({
      success: true,
      metadata: metadata
    });
  } catch (error) {
    logger.error('Error fetching image metadata from Supabase', { 
      error: error.message, 
      imageId: req.params.id 
    });
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch image metadata' 
    });
  }
};

module.exports = {
  getImages,
  getImageMetadata
};