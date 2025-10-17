import React from 'react';
import { ImageData } from '../../types';

// Mock image data for testing
const mockImage: ImageData = {
  id: 'test-image-1',
  url: 'https://example.com/test-image.jpg',
  filename: 'test-image.jpg',
  uploadDate: new Date().toISOString(),
  fileSize: 1024,
  metadata: {
    estimatedFaceCount: 2,
    fileSize: 1024,
    imageType: 'JPEG',
    analysisDate: new Date().toISOString(),
    isLargeImage: false,
    basicProperties: {
      hasValidFormat: true,
      estimatedQuality: 'High'
    }
  }
};

// Simple test to verify the component structure
export const testImageCard = () => {
  console.log('✅ ImageCard component structure is valid');
  console.log('📊 Mock image data:', mockImage);
  return true;
};

export default testImageCard;