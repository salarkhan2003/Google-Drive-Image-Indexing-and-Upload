// Quick test to verify Supabase connection
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_KEY;

async function testConnection() {
  console.log('🔧 Testing Supabase Connection');
  console.log('================================');
  console.log('URL:', supabaseUrl);
  console.log('Anon Key:', anonKey ? anonKey.substring(0, 20) + '...' : 'Missing');
  console.log('Service Key:', serviceKey ? serviceKey.substring(0, 20) + '...' : 'Missing');
  
  if (!supabaseUrl || !serviceKey) {
    console.error('❌ Missing environment variables');
    return;
  }
  
  try {
    const supabase = createClient(supabaseUrl, serviceKey);
    
    console.log('📡 Testing connection...');
    
    // Test with a simple query to check if we can connect
    const { data, error } = await supabase
      .from('images')
      .select('*')
      .limit(1);
    
    if (error) {
      if (error.message.includes('relation "images" does not exist')) {
        console.log('⚠️  Table "images" does not exist yet - need to run database setup');
        console.log('✅ But connection to Supabase is working!');
      } else {
        console.error('❌ Connection failed:', error.message);
      }
    } else {
      console.log('✅ Connection successful!');
      console.log('🎉 Your Supabase keys are working correctly');
      console.log('📊 Found', data.length, 'images in database');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testConnection();