// Debug the specific issues with gallery and upload
require('dotenv').config();
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function debugIssues() {
  console.log('🔍 Debugging Gallery and Upload Issues');
  console.log('=====================================');
  
  try {
    // Test 1: Direct gallery API call
    console.log('\n1️⃣ Testing gallery API directly...');
    try {
      const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
      console.log('✅ Gallery API Response:');
      console.log('   Success:', galleryResponse.data.success);
      console.log('   Images count:', galleryResponse.data.images?.length || 0);
      
      if (galleryResponse.data.images && galleryResponse.data.images.length > 0) {
        console.log('   Sample image:', {
          id: galleryResponse.data.images[0].id,
          filename: galleryResponse.data.images[0].filename,
          url: galleryResponse.data.images[0].url ? 'Present' : 'Missing'
        });
      }
    } catch (galleryError) {
      console.error('❌ Gallery API Error:');
      console.error('   Status:', galleryError.response?.status);
      console.error('   Data:', galleryError.response?.data);
      console.error('   Message:', galleryError.message);
    }
    
    // Test 2: Test upload API
    console.log('\n2️⃣ Testing test upload API...');
    try {
      const testUploadResponse = await axios.post(`${API_BASE_URL}/test-upload`);
      console.log('✅ Test Upload Response:');
      console.log('   Success:', testUploadResponse.data.success);
      console.log('   Message:', testUploadResponse.data.message);
    } catch (testUploadError) {
      console.error('❌ Test Upload Error:');
      console.error('   Status:', testUploadError.response?.status);
      console.error('   Data:', testUploadError.response?.data);
      console.error('   Message:', testUploadError.message);
    }
    
    // Test 3: Google Drive upload with a simple folder
    console.log('\n3️⃣ Testing Google Drive upload...');
    try {
      const driveUploadResponse = await axios.post(`${API_BASE_URL}/upload-from-drive`, {
        driveLink: 'https://drive.google.com/drive/folders/1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS'
      }, {
        timeout: 30000 // 30 second timeout
      });
      console.log('✅ Drive Upload Response:');
      console.log('   Success:', driveUploadResponse.data.success);
      console.log('   Uploaded count:', driveUploadResponse.data.uploadedCount);
    } catch (driveUploadError) {
      console.error('❌ Drive Upload Error:');
      console.error('   Status:', driveUploadError.response?.status);
      console.error('   Data:', driveUploadError.response?.data);
      console.error('   Message:', driveUploadError.message);
      
      if (driveUploadError.code === 'ECONNABORTED') {
        console.log('   → This is a timeout error - upload is taking too long');
      }
    }
    
    // Test 4: Direct Supabase test
    console.log('\n4️⃣ Testing Supabase directly...');
    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
    
    try {
      const { data: supabaseImages, error: supabaseError } = await supabase
        .from('images')
        .select('*')
        .limit(3);
      
      if (supabaseError) {
        console.error('❌ Supabase Error:', supabaseError.message);
      } else {
        console.log('✅ Supabase Direct Access:');
        console.log('   Images found:', supabaseImages.length);
      }
    } catch (supabaseDirectError) {
      console.error('❌ Supabase Direct Error:', supabaseDirectError.message);
    }
    
  } catch (error) {
    console.error('❌ General Error:', error.message);
  }
}

debugIssues();