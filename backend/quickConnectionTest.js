// Quick test to verify everything is working
const axios = require('axios');

async function quickTest() {
  console.log('🚀 Quick Connection Test');
  console.log('========================');
  
  try {
    // Test health
    const health = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Health:', health.data);
    
    // Test gallery
    const gallery = await axios.get('http://localhost:5000/api/images');
    console.log('✅ Gallery:', gallery.data.success, `- ${gallery.data.images.length} images`);
    
    console.log('\n🎉 Everything is working!');
    console.log('Frontend should now connect properly on port 5000');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

quickTest();