const sharp = require('sharp');
const logger = require('../utils/logger');

/**
 * Compress and resize an image using Sharp
 * @param {Buffer} imageBuffer - Original image buffer
 * @returns {Buffer} Compressed image buffer
 */
const compressImage = async (imageBuffer) => {
  try {
    // Get image metadata
    const metadata = await sharp(imageBuffer).metadata();
    
    logger.info('Compressing image', { 
      originalWidth: metadata.width, 
      originalHeight: metadata.height,
      originalSize: imageBuffer.length
    });
    
    // Resize if width > 2000px (maintain aspect ratio)
    let resizedBuffer = imageBuffer;
    if (metadata.width > 2000) {
      const ratio = 2000 / metadata.width;
      const newHeight = Math.round(metadata.height * ratio);
      
      resizedBuffer = await sharp(imageBuffer)
        .resize(2000, newHeight, { 
          fit: 'inside',
          withoutEnlargement: true
        })
        .toBuffer();
        
      logger.info('Resized image', { 
        newWidth: 2000, 
        newHeight: newHeight 
      });
    }
    
    // Convert to JPEG with quality 70% and ensure file size < 500KB
    let compressedBuffer = await sharp(resizedBuffer)
      .jpeg({ quality: 70 })
      .toBuffer();
    
    // If still too large, reduce quality further
    let quality = 70;
    while (compressedBuffer.length > 500 * 1024 && quality > 30) {
      quality -= 5;
      compressedBuffer = await sharp(resizedBuffer)
        .jpeg({ quality: quality })
        .toBuffer();
    }
    
    logger.info('Image compression completed', { 
      finalSize: compressedBuffer.length,
      quality: quality
    });
    
    return compressedBuffer;
  } catch (error) {
    logger.error('Error compressing image', { error: error.message });
    throw new Error(`Failed to compress image: ${error.message}`);
  }
};

module.exports = {
  compressImage
};