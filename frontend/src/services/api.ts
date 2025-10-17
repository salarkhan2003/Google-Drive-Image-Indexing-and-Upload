import axios from 'axios';
import { UploadResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' }
});

/**
 * Upload images from Google Drive link
 * @param driveLink Google Drive folder link
 * @returns Upload response with processed images
 */
export const uploadFromDrive = async (driveLink: string): Promise<UploadResponse> => {
  try {
    console.log('🚀 Starting upload from:', driveLink);
    const { data } = await api.post<UploadResponse>('/upload-from-drive', { driveLink });
    console.log('✅ Upload response:', data);
    
    if (!data.success) {
      throw new Error(data.error || 'Upload failed');
    }
    
    return data;
  } catch (error) {
    console.error('❌ Upload Error:', error);
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.error || error.message || 'Failed to upload from Google Drive';
      console.error('📄 Upload error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw new Error(errorMessage);
    }
    throw error;
  }
};

/**
 * Get all processed images
 * @returns Array of image data
 */
export const getImages = async () => {
  try {
    console.log('🔍 Fetching images from:', API_BASE_URL + '/images');
    const { data } = await api.get('/images');
    console.log('📊 API Response:', data);
    
    if (!data.success) {
      throw new Error(data.error || 'API returned unsuccessful response');
    }
    
    return data.images || [];
  } catch (error) {
    console.error('❌ API Error:', error);
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.error || error.message || 'Failed to fetch images';
      console.error('📄 Error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw new Error(errorMessage);
    }
    throw error;
  }
};

/**
 * Get metadata for a specific image
 * @param id Image ID
 * @returns Image metadata
 */
export const getImageMetadata = async (id: string) => {
  try {
    const { data } = await api.get(`/images/${id}/metadata`);
    return data.metadata;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || 'Failed to fetch image metadata');
    }
    throw error;
  }
};