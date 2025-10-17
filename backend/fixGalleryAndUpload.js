// Fix both gallery and upload issues
require('dotenv').config();
const express = require('express');
const axios = require('axios');

async function fixIssues() {
  console.log('🔧 Fixing Gallery and Upload Issues');
  console.log('===================================');
  
  const API_BASE_URL = 'http://localhost:5000/api';
  
  try {
    // Test 1: Check if server is responding
    console.log('\n1️⃣ Testing server health...');
    const health = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Server is healthy:', health.data);
    
    // Test 2: Test gallery endpoint with detailed logging
    console.log('\n2️⃣ Testing gallery endpoint...');
    try {
      const galleryResponse = await axios.get(`${API_BASE_URL}/images`);
      console.log('✅ Gallery Response:');
      console.log('   Status:', galleryResponse.status);
      console.log('   Success:', galleryResponse.data.success);
      console.log('   Images:', galleryResponse.data.images?.length || 0);
      
      // Check if images have proper structure
      if (galleryResponse.data.images && galleryResponse.data.images.length > 0) {
        const sampleImage = galleryResponse.data.images[0];
        console.log('   Sample image structure:');
        console.log('     ID:', sampleImage.id ? '✅' : '❌');
        console.log('     URL:', sampleImage.url ? '✅' : '❌');
        console.log('     Filename:', sampleImage.filename ? '✅' : '❌');
        console.log('     Metadata:', sampleImage.metadata ? '✅' : '❌');
      }
    } catch (galleryError) {
      console.error('❌ Gallery Error:', galleryError.response?.data || galleryError.message);
    }
    
    // Test 3: Test upload with mock data first
    console.log('\n3️⃣ Testing mock upload...');
    try {
      const mockUpload = await axios.post(`${API_BASE_URL}/test-upload`);
      console.log('✅ Mock Upload:', mockUpload.data);
    } catch (mockError) {
      console.error('❌ Mock Upload Error:', mockError.response?.data || mockError.message);
    }
    
    // Test 4: Test Google Drive upload with timeout handling
    console.log('\n4️⃣ Testing Google Drive upload...');
    try {
      const driveUpload = await axios.post(`${API_BASE_URL}/upload-from-drive`, {
        driveLink: 'https://drive.google.com/drive/folders/1PiO5KDyrazJf-DSnjjUtwASlAlqnEUqS'
      }, {
        timeout: 60000 // 60 seconds
      });
      console.log('✅ Drive Upload:', driveUpload.data);
    } catch (driveError) {
      console.error('❌ Drive Upload Error:');
      if (driveError.code === 'ECONNABORTED') {
        console.error('   → Timeout: Upload is taking too long');
        console.log('   💡 This might be normal for large folders');
      } else {
        console.error('   Status:', driveError.response?.status);
        console.error('   Data:', driveError.response?.data);
        console.error('   Message:', driveError.message);
      }
    }
    
    // Test 5: Direct Supabase connection
    console.log('\n5️⃣ Testing Supabase connection...');
    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
    
    const { data: images, error } = await supabase
      .from('images')
      .select('*')
      .limit(5);
    
    if (error) {
      console.error('❌ Supabase Error:', error.message);
    } else {
      console.log('✅ Supabase Direct:', images.length, 'images found');
    }
    
    console.log('\n📋 Summary:');
    console.log('1. If gallery works here but not in frontend → Frontend issue');
    console.log('2. If upload times out → Normal for large folders');
    console.log('3. If Supabase works → Backend API issue');
    console.log('4. Check browser console for frontend errors');
    
  } catch (error) {
    console.error('❌ General Error:', error.message);
  }
}

fixIssues();