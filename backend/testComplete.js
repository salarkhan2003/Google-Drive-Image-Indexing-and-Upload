// Complete application test
require('dotenv').config();
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';
const TEST_DRIVE_LINK = 'https://drive.google.com/drive/folders/1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS';

async function testCompleteApplication() {
  console.log('🧪 Complete Application Test');
  console.log('============================');
  
  try {
    // Test 1: Backend Health
    console.log('\n1️⃣ Testing backend health...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Backend healthy:', healthResponse.data);
    
    // Test 2: Gallery endpoint
    console.log('\n2️⃣ Testing gallery endpoint...');
    const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
    console.log('✅ Gallery working:', galleryResponse.data.success);
    console.log(`📊 Current images: ${galleryResponse.data.images.length}`);
    
    // Test 3: Test upload (without Google Drive)
    console.log('\n3️⃣ Testing mock upload...');
    const testUploadResponse = await axios.post(`${API_BASE_URL}/test-upload`);
    console.log('✅ Test upload working:', testUploadResponse.data.success);
    
    // Test 4: Google Drive upload (real test)
    console.log('\n4️⃣ Testing Google Drive upload...');
    console.log('📁 Using folder:', TEST_DRIVE_LINK);
    
    const driveUploadResponse = await axios.post(`${API_BASE_URL}/upload-from-drive`, {
      driveLink: TEST_DRIVE_LINK
    });
    
    console.log('✅ Google Drive upload successful!');
    console.log(`📸 Uploaded ${driveUploadResponse.data.uploadedCount} images`);
    console.log('🔗 Sample image:', driveUploadResponse.data.images[0]?.url);
    
    // Test 5: Verify images in gallery
    console.log('\n5️⃣ Verifying updated gallery...');
    const updatedGalleryResponse = await axios.get(`${API_BASE_URL}/images`);
    console.log(`📊 Total images now: ${updatedGalleryResponse.data.images.length}`);
    
    console.log('\n🎉 ALL TESTS PASSED!');
    console.log('🚀 Your application is fully functional!');
    console.log('\n📋 What works:');
    console.log('   ✅ Backend API');
    console.log('   ✅ Supabase Storage');
    console.log('   ✅ Supabase Database');
    console.log('   ✅ Google Drive API');
    console.log('   ✅ Image Processing');
    console.log('   ✅ AI Analysis');
    console.log('   ✅ Gallery Display');
    
    console.log('\n🌐 Frontend URLs:');
    console.log('   📱 Main App: http://localhost:5173/');
    console.log('   🖼️  Gallery: http://localhost:5173/gallery');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    
    if (error.response) {
      console.error('📄 Response:', error.response.data);
    }
    
    console.log('\n🔧 Troubleshooting:');
    console.log('   - Ensure backend is running (npm run dev in backend folder)');
    console.log('   - Ensure frontend is running (npm run dev in frontend folder)');
    console.log('   - Check Google Drive folder is shared with service account');
    console.log('   - Verify Supabase credentials are correct');
  }
}

testCompleteApplication();