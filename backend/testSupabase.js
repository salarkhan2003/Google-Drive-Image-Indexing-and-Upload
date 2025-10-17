const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Test Supabase connection
async function testConnection() {
  const supabaseUrl = 'https://rbpkwztpnofawxizvjto.supabase.co';
  
  // You need to replace these with your actual keys
  const anonKey = 'your_anon_key_here';
  const serviceKey = 'your_service_key_here';
  
  console.log('Testing Supabase connection...');
  console.log('URL:', supabaseUrl);
  
  try {
    const supabase = createClient(supabaseUrl, serviceKey);
    
    // Test basic connection
    const { data, error } = await supabase.from('_test').select('*').limit(1);
    
    if (error) {
      console.log('Connection test result:', error.message);
      console.log('This is expected if tables don\'t exist yet.');
    } else {
      console.log('✅ Connection successful!');
    }
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testConnection();