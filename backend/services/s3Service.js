const { S3Client, PutObjectCommand, ListObjectsV2Command, HeadObjectCommand } = require('@aws-sdk/client-s3');
const logger = require('../utils/logger');

// Initialize AWS S3 client
const initializeS3Client = () => {
  try {
    const client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
      }
    });
    return client;
  } catch (error) {
    logger.error('Failed to initialize AWS S3 client', { error: error.message });
    throw new Error('Failed to initialize AWS S3 client');
  }
};

/**
 * Upload an image to AWS S3 with metadata
 * @param {Buffer} imageBuffer - Image buffer
 * @param {string} originalName - Original filename
 * @param {Object} metadata - Image metadata
 * @returns {Object} Upload result
 */
const uploadImage = async (imageBuffer, originalName, metadata) => {
  try {
    const client = initializeS3Client();
    const bucketName = process.env.S3_BUCKET_NAME;
    
    // Generate unique key: timestamp-originalname.jpg
    const timestamp = Date.now();
    const fileExtension = originalName.substring(originalName.lastIndexOf('.'));
    const key = `${timestamp}-${originalName.replace(fileExtension, '')}.jpg`;
    
    // Prepare metadata for S3
    const s3Metadata = {
      'face-count': metadata.faceCount.toString(),
      'upload-date': metadata.uploadDate,
      'labels': JSON.stringify(metadata.labels)
    };
    
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: imageBuffer,
      ContentType: 'image/jpeg',
      Metadata: s3Metadata,
      ACL: 'public-read'
    });
    
    await client.send(command);
    
    // Generate public URL
    const url = `https://${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
    
    logger.info('Image uploaded to S3', { key, url });
    
    return {
      key: key,
      url: url
    };
  } catch (error) {
    logger.error('Error uploading image to S3', { error: error.message });
    throw new Error(`Failed to upload image to S3: ${error.message}`);
  }
};

/**
 * Get all images from S3 bucket
 * @returns {Array} Array of image objects
 */
const getAllImages = async () => {
  try {
    const client = initializeS3Client();
    const bucketName = process.env.S3_BUCKET_NAME;
    
    const command = new ListObjectsV2Command({
      Bucket: bucketName,
      MaxKeys: 1000
    });
    
    const response = await client.send(command);
    
    const images = [];
    if (response.Contents) {
      for (const item of response.Contents) {
        // Skip non-image files
        if (!item.Key.endsWith('.jpg')) continue;
        
        const url = `https://${bucketName}.s3.${process.env.AWS_REGION}.amazonaws.com/${item.Key}`;
        
        images.push({
          id: item.Key,
          url: url,
          filename: item.Key,
          lastModified: item.LastModified
        });
      }
    }
    
    logger.info('Retrieved images from S3', { count: images.length });
    
    return images;
  } catch (error) {
    logger.error('Error retrieving images from S3', { error: error.message });
    throw new Error(`Failed to retrieve images from S3: ${error.message}`);
  }
};

/**
 * Get metadata for a specific image from S3
 * @param {string} key - S3 object key
 * @returns {Object} Image metadata
 */
const getImageMetadata = async (key) => {
  try {
    const client = initializeS3Client();
    const bucketName = process.env.S3_BUCKET_NAME;
    
    const command = new HeadObjectCommand({
      Bucket: bucketName,
      Key: key
    });
    
    const response = await client.send(command);
    
    // Parse metadata from S3 response
    const metadata = {
      faceCount: parseInt(response.Metadata['face-count'] || 0),
      uploadDate: response.Metadata['upload-date'] || null,
      labels: JSON.parse(response.Metadata['labels'] || '[]')
    };
    
    logger.info('Retrieved image metadata from S3', { key });
    
    return metadata;
  } catch (error) {
    logger.error('Error retrieving image metadata from S3', { 
      error: error.message, 
      key 
    });
    throw new Error(`Failed to retrieve image metadata from S3: ${error.message}`);
  }
};

module.exports = {
  uploadImage,
  getAllImages,
  getImageMetadata
};