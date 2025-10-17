// Simple startup script without external dependencies
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Image Indexer Application');
console.log('====================================');

console.log('\n📋 Manual Startup Instructions:');
console.log('1. Open TWO terminal windows');
console.log('2. In Terminal 1: cd backend && npm run dev');
console.log('3. In Terminal 2: cd frontend && npm run dev');
console.log('4. Wait for both servers to start');
console.log('5. Open http://localhost:5173/ in your browser');

console.log('\n🔧 Or follow these steps:');
console.log('');

// Check if we're in the right directory
const fs = require('fs');
if (!fs.existsSync('./backend') || !fs.existsSync('./frontend')) {
  console.error('❌ Error: backend or frontend folder not found');
  console.log('Make sure you\'re in the project root directory');
  process.exit(1);
}

console.log('✅ Project structure verified');
console.log('');
console.log('🎯 Next steps:');
console.log('1. Start backend:  cd backend && npm run dev');
console.log('2. Start frontend: cd frontend && npm run dev');
console.log('3. Test the app:   http://localhost:5173/');
console.log('');
console.log('💡 Tip: Keep both terminals open while using the app');