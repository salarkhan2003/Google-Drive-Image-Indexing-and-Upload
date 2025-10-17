// Complete application runner and tester
const { spawn } = require('child_process');
const axios = require('axios');
const path = require('path');

let backendProcess = null;
let frontendProcess = null;

async function runApplication() {
  console.log('🚀 Starting Complete Image Indexer Application');
  console.log('===============================================');
  
  try {
    // Step 1: Start Backend
    console.log('\n1️⃣ Starting backend server...');
    backendProcess = spawn('npm', ['run', 'dev'], {
      cwd: path.join(__dirname, 'backend'),
      stdio: 'pipe',
      shell: true
    });
    
    backendProcess.stdout.on('data', (data) => {
      console.log('Backend:', data.toString().trim());
    });
    
    backendProcess.stderr.on('data', (data) => {
      console.error('Backend Error:', data.toString().trim());
    });
    
    // Wait for backend to start
    console.log('⏳ Waiting for backend to start...');
    await waitForServer('http://localhost:5000/api/health', 30000);
    console.log('✅ Backend started successfully!');
    
    // Step 2: Test Backend APIs
    console.log('\n2️⃣ Testing backend APIs...');
    await testBackendAPIs();
    
    // Step 3: Start Frontend
    console.log('\n3️⃣ Starting frontend server...');
    frontendProcess = spawn('npm', ['run', 'dev'], {
      cwd: path.join(__dirname, 'frontend'),
      stdio: 'pipe',
      shell: true
    });
    
    frontendProcess.stdout.on('data', (data) => {
      console.log('Frontend:', data.toString().trim());
    });
    
    frontendProcess.stderr.on('data', (data) => {
      console.error('Frontend Error:', data.toString().trim());
    });
    
    // Wait for frontend to start
    console.log('⏳ Waiting for frontend to start...');
    await waitForServer('http://localhost:5173', 30000);
    console.log('✅ Frontend started successfully!');
    
    // Step 4: Final Summary
    console.log('\n🎉 APPLICATION READY!');
    console.log('====================');
    console.log('🌐 Frontend: http://localhost:5173/');
    console.log('🔧 Backend API: http://localhost:5000/api');
    console.log('🖼️ Gallery: http://localhost:5173/gallery');
    console.log('🧪 Debug Tool: frontend/debug.html');
    
    console.log('\n📋 To stop the application:');
    console.log('   Press Ctrl+C in this terminal');
    
    // Keep the process running
    process.on('SIGINT', () => {
      console.log('\n🛑 Stopping application...');
      if (backendProcess) backendProcess.kill();
      if (frontendProcess) frontendProcess.kill();
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Failed to start application:', error.message);
    if (backendProcess) backendProcess.kill();
    if (frontendProcess) frontendProcess.kill();
    process.exit(1);
  }
}

async function waitForServer(url, timeout = 30000) {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    try {
      await axios.get(url, { timeout: 2000 });
      return true;
    } catch (error) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  throw new Error(`Server at ${url} did not start within ${timeout}ms`);
}

async function testBackendAPIs() {
  const baseUrl = 'http://localhost:5000/api';
  
  try {
    // Test health
    const health = await axios.get(`${baseUrl}/health`);
    console.log('✅ Health API:', health.data.status);
    
    // Test gallery
    const gallery = await axios.get(`${baseUrl}/images`);
    console.log('✅ Gallery API:', gallery.data.success ? `${gallery.data.images.length} images` : 'Failed');
    
    // Test stats
    const stats = await axios.get(`${baseUrl}/stats`);
    console.log('✅ Stats API:', stats.data.success ? `${stats.data.stats.totalImages} total images` : 'Failed');
    
    // Test upload
    const upload = await axios.post(`${baseUrl}/test-upload`);
    console.log('✅ Upload API:', upload.data.success ? 'Working' : 'Failed');
    
  } catch (error) {
    console.error('❌ API Test Failed:', error.message);
    throw error;
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error.message);
  if (backendProcess) backendProcess.kill();
  if (frontendProcess) frontendProcess.kill();
  process.exit(1);
});

runApplication();