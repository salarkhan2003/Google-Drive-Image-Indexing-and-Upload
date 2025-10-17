// Quick diagnosis of the 404/500 errors
const axios = require('axios');

async function quickDiagnosis() {
  console.log('🔍 Quick Diagnosis of API Errors');
  console.log('=================================');
  
  const baseUrls = [
    'http://localhost:5000',
    'http://localhost:50001', 
    'http://localhost:3000'
  ];
  
  // Test different ports to find where server is running
  for (const baseUrl of baseUrls) {
    console.log(`\n🔍 Testing ${baseUrl}...`);
    try {
      const response = await axios.get(`${baseUrl}/api/health`, { timeout: 2000 });
      console.log(`✅ Server found at ${baseUrl}!`);
      console.log('   Response:', response.data);
      
      // Test other endpoints on this port
      console.log(`\n📊 Testing endpoints on ${baseUrl}:`);
      
      try {
        const images = await axios.get(`${baseUrl}/api/images`);
        console.log('✅ /api/images:', images.data.success ? 'Working' : 'Failed');
      } catch (e) {
        console.log('❌ /api/images:', e.response?.status || e.message);
      }
      
      try {
        const stats = await axios.get(`${baseUrl}/api/stats`);
        console.log('✅ /api/stats:', stats.data.success ? 'Working' : 'Failed');
      } catch (e) {
        console.log('❌ /api/stats:', e.response?.status || e.message);
      }
      
      return baseUrl; // Found working server
      
    } catch (error) {
      console.log(`❌ No server at ${baseUrl}`);
    }
  }
  
  console.log('\n❌ No server found on any common port!');
  console.log('💡 Make sure to start the backend with: npm run dev');
  return null;
}

quickDiagnosis();