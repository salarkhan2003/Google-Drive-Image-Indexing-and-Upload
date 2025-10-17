// Comprehensive fix for connection issues
require('dotenv').config();
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function fixConnections() {
  console.log('🔧 Fixing Connection Issues');
  console.log('===========================');
  
  try {
    // Step 1: Test backend health
    console.log('\n1️⃣ Testing backend health...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Backend is running:', healthResponse.data);
    
    // Step 2: Test Supabase connection
    console.log('\n2️⃣ Testing Supabase connection...');
    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
    
    const { data: images, error } = await supabase
      .from('images')
      .select('*')
      .limit(5);
    
    if (error) {
      console.error('❌ Supabase error:', error.message);
      
      // Try to create table if it doesn't exist
      console.log('🔧 Attempting to create images table...');
      // This would need to be done manually in Supabase dashboard
      console.log('Please run the SQL from backend/manualSetup.sql in your Supabase dashboard');
    } else {
      console.log(`✅ Supabase working - found ${images.length} images`);
    }
    
    // Step 3: Test gallery endpoint
    console.log('\n3️⃣ Testing gallery endpoint...');
    try {
      const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
      console.log('✅ Gallery endpoint working:', galleryResponse.data.success);
    } catch (galleryError) {
      console.error('❌ Gallery endpoint error:', galleryError.response?.data || galleryError.message);
    }
    
    // Step 4: Test upload endpoint
    console.log('\n4️⃣ Testing upload endpoint...');
    try {
      const uploadResponse = await axios.post(`${API_BASE_URL}/test-upload`);
      console.log('✅ Upload endpoint working:', uploadResponse.data.success);
    } catch (uploadError) {
      console.error('❌ Upload endpoint error:', uploadError.response?.data || uploadError.message);
    }
    
    // Step 5: Provide solutions
    console.log('\n🎯 Solutions:');
    console.log('1. Make sure backend is running: npm run dev (in backend folder)');
    console.log('2. Make sure frontend is running: npm run dev (in frontend folder)');
    console.log('3. Check Supabase credentials in .env file');
    console.log('4. Run SQL setup in Supabase dashboard if needed');
    console.log('5. Open frontend test: http://localhost:5173/');
    
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n🔧 Backend not running! Please start it with:');
      console.log('cd backend && npm run dev');
    }
  }
}

fixConnections();