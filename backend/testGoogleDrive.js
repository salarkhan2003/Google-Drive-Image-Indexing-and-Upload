// Test Google Drive API connection
require('dotenv').config();
const { google } = require('googleapis');

async function testGoogleDriveConnection() {
  console.log('🔧 Testing Google Drive API Connection');
  console.log('=====================================');
  
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
      },
      scopes: ['https://www.googleapis.com/auth/drive.readonly']
    });
    
    const drive = google.drive({ version: 'v3', auth });
    
    console.log('📧 Service Account Email:', process.env.GOOGLE_CLIENT_EMAIL);
    console.log('🔑 Private Key Length:', process.env.GOOGLE_PRIVATE_KEY.length);
    
    // Test basic API access
    console.log('📡 Testing API access...');
    const response = await drive.about.get({ fields: 'user' });
    
    console.log('✅ Google Drive API connection successful!');
    console.log('👤 Connected as:', response.data.user.displayName);
    console.log('📧 Email:', response.data.user.emailAddress);
    
    console.log('\n📋 Next steps:');
    console.log('1. Share your Google Drive folder with:', process.env.GOOGLE_CLIENT_EMAIL);
    console.log('2. Test uploading from the frontend');
    
  } catch (error) {
    console.error('❌ Google Drive API test failed:', error.message);
    
    if (error.message.includes('invalid_grant')) {
      console.log('\n🔧 Possible fixes:');
      console.log('- Check that the private key is correctly formatted');
      console.log('- Ensure the service account is enabled');
    }
  }
}

testGoogleDriveConnection();