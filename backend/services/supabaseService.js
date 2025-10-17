const { createClient } = require('@supabase/supabase-js');
const logger = require('../utils/logger');

let supabase = null;

const initializeSupabase = () => {
  if (!supabase) {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase URL and Service Key are required');
    }
    
    supabase = createClient(supabaseUrl, supabaseKey);
  }
  return supabase;
};

const uploadImageToSupabase = async (imageBuffer, filename) => {
  try {
    const client = initializeSupabase();
    
    // Generate unique key: timestamp-originalname
    const timestamp = Date.now();
    const key = `${timestamp}-${filename}`;
    
    // Upload to Supabase Storage
    const { data, error } = await client.storage
      .from('images')
      .upload(key, imageBuffer, {
        contentType: 'image/jpeg',
        upsert: false
      });

    if (error) {
      throw new Error(`Supabase upload failed: ${error.message}`);
    }

    // Get public URL
    const { data: { publicUrl } } = client.storage
      .from('images')
      .getPublicUrl(key);

    // Store metadata in database
    const { data: dbData, error: dbError } = await client
      .from('images')
      .insert([
        {
          id: key,
          filename: filename,
          url: publicUrl,
          upload_date: new Date().toISOString(),
          file_size: imageBuffer.length
        }
      ])
      .select();

    if (dbError) {
      logger.warn('Failed to store image metadata in database', { error: dbError.message });
    }

    logger.info('Image uploaded to Supabase', { key, url: publicUrl });
    
    return {
      key,
      url: publicUrl,
      filename
    };
  } catch (error) {
    logger.error('Error uploading image to Supabase', { error: error.message });
    throw error;
  }
};

const getAllImagesFromSupabase = async () => {
  try {
    const client = initializeSupabase();
    
    // Get all images from database
    const { data, error } = await client
      .from('images')
      .select('*')
      .order('upload_date', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch images: ${error.message}`);
    }

    const images = data.map(item => ({
      id: item.id,
      url: item.url,
      filename: item.filename,
      uploadDate: item.upload_date,
      fileSize: item.file_size,
      metadata: item.metadata || {}
    }));

    logger.info('Retrieved images from Supabase', { count: images.length });
    return images;
  } catch (error) {
    logger.error('Error retrieving images from Supabase', { error: error.message });
    throw error;
  }
};

const getImageMetadata = async (imageId) => {
  try {
    const client = initializeSupabase();
    
    const { data, error } = await client
      .from('images')
      .select('*')
      .eq('id', imageId)
      .single();

    if (error) {
      throw new Error(`Image not found: ${error.message}`);
    }

    return {
      id: data.id,
      filename: data.filename,
      url: data.url,
      uploadDate: data.upload_date,
      fileSize: data.file_size,
      metadata: data.metadata || {}
    };
  } catch (error) {
    logger.error('Error getting image metadata from Supabase', { error: error.message });
    throw error;
  }
};

const updateImageMetadata = async (imageId, metadata) => {
  try {
    const client = initializeSupabase();
    
    const { data, error } = await client
      .from('images')
      .update({ metadata })
      .eq('id', imageId)
      .select();

    if (error) {
      throw new Error(`Failed to update metadata: ${error.message}`);
    }

    logger.info('Updated image metadata in Supabase', { imageId });
    return data[0];
  } catch (error) {
    logger.error('Error updating image metadata in Supabase', { error: error.message });
    throw error;
  }
};

module.exports = {
  uploadImageToSupabase,
  getAllImagesFromSupabase,
  getImageMetadata,
  updateImageMetadata
};