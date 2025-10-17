// Test Supabase connection specifically
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

async function testSupabaseConnection() {
  console.log('🔧 Testing Supabase Connection');
  console.log('==============================');
  
  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY;
    
    console.log('📡 Connecting to:', supabaseUrl);
    console.log('🔑 Using service key:', supabaseKey ? supabaseKey.substring(0, 20) + '...' : 'Missing');
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Test 1: Check connection
    console.log('\n1️⃣ Testing basic connection...');
    const { data: testData, error: testError } = await supabase
      .from('images')
      .select('count(*)')
      .limit(1);
    
    if (testError) {
      console.error('❌ Connection test failed:', testError.message);
    } else {
      console.log('✅ Connection successful');
    }
    
    // Test 2: Get all images
    console.log('\n2️⃣ Testing image retrieval...');
    const { data: images, error: imagesError } = await supabase
      .from('images')
      .select('*')
      .order('upload_date', { ascending: false });
    
    if (imagesError) {
      console.error('❌ Image retrieval failed:', imagesError.message);
    } else {
      console.log(`✅ Retrieved ${images.length} images`);
      if (images.length > 0) {
        console.log('📸 Sample image:', {
          id: images[0].id,
          filename: images[0].filename,
          url: images[0].url ? images[0].url.substring(0, 50) + '...' : 'No URL'
        });
      }
    }
    
    // Test 3: Storage bucket
    console.log('\n3️⃣ Testing storage bucket...');
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
    
    if (bucketError) {
      console.error('❌ Storage test failed:', bucketError.message);
    } else {
      console.log('✅ Storage accessible');
      const imagesBucket = buckets.find(b => b.name === 'images');
      if (imagesBucket) {
        console.log('📁 Images bucket found:', imagesBucket.name);
      } else {
        console.log('⚠️  Images bucket not found');
      }
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testSupabaseConnection();