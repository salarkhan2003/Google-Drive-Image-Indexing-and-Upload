// Test all backend endpoints
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testAllEndpoints() {
  console.log('🧪 Testing All Backend Endpoints');
  console.log('=================================');
  
  try {
    // Test 1: Health check
    console.log('\n1️⃣ Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health:', healthResponse.data);
    
    // Test 2: Gallery endpoint
    console.log('\n2️⃣ Testing gallery endpoint...');
    try {
      const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
      console.log('✅ Gallery:', galleryResponse.data);
    } catch (galleryError) {
      console.error('❌ Gallery error:', galleryError.response?.data || galleryError.message);
    }
    
    // Test 3: Test upload endpoint
    console.log('\n3️⃣ Testing test upload endpoint...');
    try {
      const testUploadResponse = await axios.post(`${API_BASE_URL}/test-upload`);
      console.log('✅ Test upload:', testUploadResponse.data);
    } catch (testError) {
      console.error('❌ Test upload error:', testError.response?.data || testError.message);
    }
    
    // Test 4: Google Drive upload
    console.log('\n4️⃣ Testing Google Drive upload...');
    try {
      const driveResponse = await axios.post(`${API_BASE_URL}/upload-from-drive`, {
        driveLink: 'https://drive.google.com/drive/folders/1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS'
      });
      console.log('✅ Drive upload:', driveResponse.data);
    } catch (driveError) {
      console.error('❌ Drive upload error:', driveError.response?.data || driveError.message);
    }
    
  } catch (error) {
    console.error('❌ Connection error:', error.message);
  }
}

testAllEndpoints();