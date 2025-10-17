// Startup script to ensure server starts correctly
require('dotenv').config();

console.log('🚀 Starting Image Indexer Backend Server');
console.log('========================================');

// Check environment variables
console.log('📋 Environment Check:');
console.log('   PORT:', process.env.PORT || '5000 (default)');
console.log('   NODE_ENV:', process.env.NODE_ENV || 'development (default)');
console.log('   FRONTEND_URL:', process.env.FRONTEND_URL || 'Not set');
console.log('   SUPABASE_URL:', process.env.SUPABASE_URL ? 'Set ✅' : 'Missing ❌');
console.log('   SUPABASE_SERVICE_KEY:', process.env.SUPABASE_SERVICE_KEY ? 'Set ✅' : 'Missing ❌');
console.log('   GOOGLE_CLIENT_EMAIL:', process.env.GOOGLE_CLIENT_EMAIL ? 'Set ✅' : 'Missing ❌');

// Test Supabase connection
console.log('\n🔧 Testing Supabase connection...');
try {
  const { createClient } = require('@supabase/supabase-js');
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
  console.log('✅ Supabase client initialized');
} catch (error) {
  console.error('❌ Supabase initialization failed:', error.message);
}

// Start the server
console.log('\n🌐 Starting Express server...');
try {
  require('./server.js');
} catch (error) {
  console.error('❌ Server startup failed:', error.message);
  console.error('Stack trace:', error.stack);
  process.exit(1);
}