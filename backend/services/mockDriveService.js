// Mock Google Drive service for testing without actual Google Drive access
const logger = require('../utils/logger');

/**
 * Mock function to simulate getting images from Google Drive
 * @param {string} folderId - Google Drive folder ID (ignored in mock)
 * @returns {Array} Array of mock image file objects
 */
const getImagesFromFolder = async (folderId) => {
  logger.info('Using mock Google Drive service', { folderId });
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return mock image data
  const mockImages = [
    {
      id: 'mock_image_1',
      name: 'sample-image-1.jpg',
      mimeType: 'image/jpeg'
    },
    {
      id: 'mock_image_2', 
      name: 'sample-image-2.png',
      mimeType: 'image/png'
    }
  ];
  
  logger.info(`Mock: Found ${mockImages.length} images in folder`);
  return mockImages;
};

/**
 * Mock function to simulate downloading an image
 * @param {string} fileId - Google Drive file ID
 * @returns {Buffer} Mock image buffer
 */
const downloadImage = async (fileId) => {
  logger.info('Mock: Downloading image', { fileId });
  
  // Simulate download delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Create a simple mock image buffer (1x1 pixel PNG)
  const mockImageBuffer = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
    0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, 0x00, 0x00, 0x00,
    0x0C, 0x49, 0x44, 0x41, 0x54, 0x08, 0xD7, 0x63, 0xF8, 0x00, 0x00, 0x00,
    0x01, 0x00, 0x01, 0x5C, 0xC2, 0x5D, 0xB4, 0x00, 0x00, 0x00, 0x00, 0x49,
    0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
  ]);
  
  logger.info('Mock: Successfully downloaded image', { fileId, size: mockImageBuffer.length });
  return mockImageBuffer;
};

module.exports = {
  getImagesFromFolder,
  downloadImage
};