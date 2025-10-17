// Simple test to verify the frontend builds correctly
import { execSync } from 'child_process';

console.log('🔧 Testing Frontend Build');
console.log('========================');

try {
  console.log('1️⃣ Checking TypeScript compilation...');
  execSync('npx tsc --noEmit', { stdio: 'inherit' });
  console.log('✅ TypeScript compilation successful');
  
  console.log('\n2️⃣ Testing Vite build...');
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Vite build successful');
  
  console.log('\n🎉 All frontend tests passed!');
  console.log('Frontend is ready to run with: npm run dev');
  
} catch (error) {
  console.error('❌ Frontend test failed:', error.message);
  process.exit(1);
}