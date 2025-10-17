// Debug the full upload process step by step
require('dotenv').config();
const driveService = require('./services/driveService');
const imageProcessor = require('./services/imageProcessor');
const rekognitionService = require('./services/rekognitionService');
const supabaseService = require('./services/supabaseService');

async function debugUploadProcess() {
  console.log('🔍 Debugging Upload Process');
  console.log('============================');
  
  // Test with your Google Drive folder ID
  const testFolderId = '1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS'; // From your earlier logs
  
  try {
    // Step 1: Test Google Drive folder access
    console.log('\n1️⃣ Testing Google Drive folder access...');
    const images = await driveService.getImagesFromFolder(testFolderId);
    console.log(`✅ Found ${images.length} images in folder`);
    
    if (images.length === 0) {
      console.log('❌ No images found. Make sure:');
      console.log('   - Folder is shared with:', process.env.GOOGLE_CLIENT_EMAIL);
      console.log('   - Folder contains image files (.jpg, .png, etc.)');
      return;
    }
    
    // Test with first image only
    const testImage = images[0];
    console.log(`📸 Testing with image: ${testImage.name}`);
    
    // Step 2: Test image download
    console.log('\n2️⃣ Testing image download...');
    const imageBuffer = await driveService.downloadImage(testImage.id);
    console.log(`✅ Downloaded image: ${imageBuffer.length} bytes`);
    
    // Step 3: Test image compression
    console.log('\n3️⃣ Testing image compression...');
    const compressedBuffer = await imageProcessor.compressImage(imageBuffer);
    console.log(`✅ Compressed image: ${compressedBuffer.length} bytes`);
    
    // Step 4: Test image analysis
    console.log('\n4️⃣ Testing image analysis...');
    const analysisData = await rekognitionService.analyzeImage(compressedBuffer, testImage.name);
    console.log('✅ Analysis completed:', JSON.stringify(analysisData, null, 2));
    
    // Step 5: Test Supabase upload
    console.log('\n5️⃣ Testing Supabase upload...');
    const supabaseResult = await supabaseService.uploadImageToSupabase(
      compressedBuffer, 
      testImage.name
    );
    console.log('✅ Supabase upload successful:', supabaseResult);
    
    // Step 6: Test metadata update
    console.log('\n6️⃣ Testing metadata update...');
    await supabaseService.updateImageMetadata(supabaseResult.key, analysisData);
    console.log('✅ Metadata updated successfully');
    
    console.log('\n🎉 All steps completed successfully!');
    console.log('The upload process should work from the frontend now.');
    
  } catch (error) {
    console.error('\n❌ Error occurred at step:', error.message);
    console.error('Stack trace:', error.stack);
    
    // Provide specific troubleshooting based on error
    if (error.message.includes('Failed to retrieve images')) {
      console.log('\n🔧 Troubleshooting:');
      console.log('- Make sure the Google Drive folder is shared with the service account');
      console.log('- Check that the folder ID is correct');
      console.log('- Verify the folder contains image files');
    } else if (error.message.includes('Supabase')) {
      console.log('\n🔧 Troubleshooting:');
      console.log('- Check Supabase credentials in .env file');
      console.log('- Verify storage bucket "images" exists');
      console.log('- Check database table "images" exists');
    }
  }
}

debugUploadProcess();