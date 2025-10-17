// Test with public Google Drive folder
require('dotenv').config();
const driveService = require('./services/driveService');

async function testPublicFolder() {
  console.log('🔧 Testing Public Google Drive Folder Access');
  console.log('=============================================');
  
  // Test with your folder (should be made public)
  const testFolderId = '1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS';
  
  try {
    console.log('📁 Testing folder ID:', testFolderId);
    
    // Test folder access
    const images = await driveService.getImagesFromFolder(testFolderId);
    console.log(`✅ Found ${images.length} images`);
    
    if (images.length > 0) {
      console.log('📸 Sample image:', images[0].name);
      
      // Test download
      console.log('⬇️  Testing download...');
      const imageBuffer = await driveService.downloadImage(images[0].id);
      console.log(`✅ Downloaded: ${imageBuffer.length} bytes`);
    }
    
    console.log('\n🎉 Public folder access working!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    console.log('\n🔧 To fix this:');
    console.log('1. Open your Google Drive folder');
    console.log('2. Click "Share" button');
    console.log('3. Change to "Anyone with the link"');
    console.log('4. Set permission to "Viewer"');
    console.log('5. Copy the link and try again');
    
    console.log('\nOr alternatively:');
    console.log('1. Share folder with: image-indexer-service@intrepid-honor-472206-k7.iam.gserviceaccount.com');
    console.log('2. Set permission to "Viewer"');
  }
}

testPublicFolder();