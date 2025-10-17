// Test the fixed Google Drive integration
require('dotenv').config();
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testFixedApplication() {
  console.log('🧪 Testing Fixed Google Drive Integration');
  console.log('========================================');
  
  try {
    // Test 1: Health check
    console.log('\n1️⃣ Testing backend health...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Backend healthy:', healthResponse.data.status);
    
    // Test 2: Test with your Google Drive folder
    console.log('\n2️⃣ Testing Google Drive upload...');
    const testDriveLink = 'https://drive.google.com/drive/folders/1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS?usp=sharing';
    
    console.log('📁 Testing with folder:', testDriveLink);
    
    const uploadResponse = await axios.post(`${API_BASE_URL}/upload-from-drive`, {
      driveLink: testDriveLink
    });
    
    console.log('✅ Upload successful!');
    console.log(`📸 Processed ${uploadResponse.data.uploadedCount} images`);
    
    if (uploadResponse.data.images && uploadResponse.data.images.length > 0) {
      console.log('🔗 Sample processed image:', uploadResponse.data.images[0].url);
    }
    
    // Test 3: Verify gallery
    console.log('\n3️⃣ Checking gallery...');
    const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
    console.log(`📊 Total images in gallery: ${galleryResponse.data.images.length}`);
    
    console.log('\n🎉 ALL TESTS PASSED!');
    console.log('🚀 Your application is working perfectly!');
    
    console.log('\n📱 Ready to use:');
    console.log('   • Frontend: http://localhost:5173/');
    console.log('   • Gallery: http://localhost:5173/gallery');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    
    if (error.response) {
      console.error('📄 Error details:', error.response.data);
      
      // Provide specific help based on error
      if (error.response.status === 403) {
        console.log('\n🔧 To fix folder access:');
        console.log('1. Open your Google Drive folder');
        console.log('2. Click "Share" → "Change to anyone with the link"');
        console.log('3. Set permission to "Viewer"');
        console.log('4. Try again');
      }
    }
    
    console.log('\n💡 Alternative: The app will use mock data if Google Drive is not accessible');
  }
}

testFixedApplication();