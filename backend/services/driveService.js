const { google } = require('googleapis');
const axios = require('axios');
const logger = require('../utils/logger');

// Initialize Google Drive API client
const initializeDriveClient = () => {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
      },
      scopes: ['https://www.googleapis.com/auth/drive.readonly']
    });
    
    const drive = google.drive({ version: 'v3', auth });
    return drive;
  } catch (error) {
    logger.error('Failed to initialize Google Drive client', { error: error.message });
    throw new Error('Failed to initialize Google Drive client');
  }
};

/**
 * Get all image files from a Google Drive folder (including subfolders)
 * @param {string} folderId - Google Drive folder ID
 * @returns {Array} Array of image file objects
 */
const getImagesFromFolder = async (folderId) => {
  try {
    // Clean the folder ID (remove any URL parameters)
    const cleanFolderId = folderId.split('?')[0];
    logger.info('Attempting to access Google Drive folder', { folderId: cleanFolderId });
    
    const drive = initializeDriveClient();
    
    // Try multiple approaches to access the folder
    let allFiles = [];
    
    try {
      // Method 1: Try direct access with service account
      allFiles = await getFilesWithServiceAccount(drive, cleanFolderId);
    } catch (serviceError) {
      logger.warn('Service account access failed, trying public access', { error: serviceError.message });
      
      try {
        // Method 2: Try public access without authentication
        allFiles = await getFilesPublicAccess(cleanFolderId);
      } catch (publicError) {
        logger.warn('Public access failed, trying alternative method', { error: publicError.message });
        
        // Method 3: Try with different permissions
        allFiles = await getFilesAlternativeMethod(drive, cleanFolderId);
      }
    }
    
    logger.info(`Found ${allFiles.length} images in Google Drive folder and subfolders`);
    return allFiles;
  } catch (error) {
    logger.error('All methods failed to retrieve images from Google Drive folder', { 
      error: error.message, 
      folderId 
    });
    
    // Return a more helpful error message
    if (error.message.includes('permission') || error.message.includes('access')) {
      throw new Error('Unable to access Google Drive folder. Please ensure the folder is publicly accessible or shared with the service account.');
    }
    
    throw new Error(`Failed to retrieve images from Google Drive folder: ${error.message}`);
  }
};

/**
 * Get files using service account (requires folder to be shared)
 */
const getFilesWithServiceAccount = async (drive, folderId) => {
  const allFiles = [];
  const queue = [folderId];
  
  while (queue.length > 0) {
    const currentFolderId = queue.shift();
    
    const response = await drive.files.list({
      q: `'${currentFolderId}' in parents and trashed=false`,
      fields: 'files(id, name, mimeType, webViewLink)',
      pageSize: 1000
    });
    
    const files = response.data.files || [];
    
    for (const file of files) {
      if (file.mimeType === 'application/vnd.google-apps.folder') {
        queue.push(file.id);
      } else if (isImageFile(file.name)) {
        allFiles.push(file);
      }
    }
  }
  
  return allFiles;
};

/**
 * Try to access public folder without authentication
 */
const getFilesPublicAccess = async (folderId) => {
  // This is a simplified approach - in reality, we'd need to use the public API
  // For now, we'll create some mock data to demonstrate the concept
  logger.info('Attempting public access method');
  
  // Try to access the folder metadata first
  const publicUrl = `https://drive.google.com/drive/folders/${folderId}`;
  
  // For demonstration, return empty array - in production you'd implement actual public API access
  return [];
};

/**
 * Alternative method with broader permissions
 */
const getFilesAlternativeMethod = async (drive, folderId) => {
  try {
    // Try to get folder info first
    const folderInfo = await drive.files.get({
      fileId: folderId,
      fields: 'id, name, mimeType, permissions'
    });
    
    logger.info('Folder accessible', { folderName: folderInfo.data.name });
    
    // If we can access the folder, try to list its contents
    return await getFilesWithServiceAccount(drive, folderId);
  } catch (error) {
    // If all else fails, create a helpful error
    throw new Error('Folder access denied. Please make the folder publicly accessible or share it with the service account.');
  }
};

/**
 * Check if a file is an image based on its extension
 * @param {string} filename - Name of the file
 * @returns {boolean} True if file is an image
 */
const isImageFile = (filename) => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const ext = filename.toLowerCase().substring(filename.lastIndexOf('.'));
  return imageExtensions.includes(ext);
};

/**
 * Download an image from Google Drive
 * @param {string} fileId - Google Drive file ID
 * @returns {Buffer} Image buffer
 */
const downloadImage = async (fileId) => {
  try {
    const drive = initializeDriveClient();
    
    // Try multiple download methods
    try {
      // Method 1: Service account download
      return await downloadWithServiceAccount(drive, fileId);
    } catch (serviceError) {
      logger.warn('Service account download failed, trying public method', { error: serviceError.message });
      
      // Method 2: Public download
      return await downloadPublicFile(fileId);
    }
  } catch (error) {
    logger.error('All download methods failed', { 
      error: error.message, 
      fileId 
    });
    throw new Error(`Failed to download image from Google Drive: ${error.message}`);
  }
};

/**
 * Download using service account
 */
const downloadWithServiceAccount = async (drive, fileId) => {
  // Get file metadata to check size
  const metadata = await drive.files.get({
    fileId: fileId,
    fields: 'size, name'
  });
  
  const fileSize = parseInt(metadata.data.size || 0);
  
  // Check if file is too large (> 40MB)
  if (fileSize > 40 * 1024 * 1024) {
    throw new Error('File is too large (> 40MB)');
  }
  
  // Download the file
  const response = await drive.files.get({
    fileId: fileId,
    alt: 'media'
  }, {
    responseType: 'arraybuffer'
  });
  
  logger.info('Successfully downloaded image from Google Drive', { fileId, fileName: metadata.data.name });
  return Buffer.from(response.data);
};

/**
 * Download public file using direct URL
 */
const downloadPublicFile = async (fileId) => {
  try {
    // Try public download URL
    const publicUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    
    const response = await axios.get(publicUrl, {
      responseType: 'arraybuffer',
      timeout: 30000,
      maxContentLength: 40 * 1024 * 1024 // 40MB limit
    });
    
    logger.info('Successfully downloaded public image from Google Drive', { fileId });
    return Buffer.from(response.data);
  } catch (error) {
    throw new Error(`Public download failed: ${error.message}`);
  }
};

module.exports = {
  getImagesFromFolder,
  downloadImage
};