// Test frontend to backend connection
const API_BASE_URL = 'http://localhost:5000/api';

async function testConnection() {
  console.log('🔧 Testing Frontend → Backend Connection');
  console.log('========================================');
  
  try {
    // Test 1: Health check
    console.log('1️⃣ Testing health endpoint...');
    const healthResponse = await fetch(`${API_BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    
    // Test 2: Gallery endpoint
    console.log('\n2️⃣ Testing gallery endpoint...');
    const galleryResponse = await fetch(`${API_BASE_URL}/images`);
    const galleryData = await galleryResponse.json();
    console.log('✅ Gallery data:', galleryData);
    
    // Test 3: Test upload endpoint
    console.log('\n3️⃣ Testing test upload endpoint...');
    const testResponse = await fetch(`${API_BASE_URL}/test-upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    const testData = await testResponse.json();
    console.log('✅ Test upload:', testData);
    
    console.log('\n🎉 All frontend connections working!');
    
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('- Make sure backend is running on port 5000');
    console.log('- Check CORS settings');
    console.log('- Verify API endpoints');
  }
}

// Run the test
testConnection();