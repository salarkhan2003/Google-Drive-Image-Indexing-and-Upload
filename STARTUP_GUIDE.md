# 🚀 Application Startup Guide

## 🔧 **Quick Start (Recommended)**

### **Option 1: Automatic Startup**
```bash
# From project root
node runApplication.js
```
This will automatically start both backend and frontend servers and test all APIs.

### **Option 2: Manual Startup**

**Terminal 1 - Backend:**
```bash
cd backend
npm install  # if not already done
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install  # if not already done
npm run dev
```

## 🧪 **Testing & Debugging**

### **Test Backend APIs:**
```bash
cd backend
node finalTest.js
```

### **Test Individual Components:**
```bash
# Test Supabase connection
cd backend
node testSupabaseConnection.js

# Test Google Drive API
cd backend
node testGoogleDrive.js

# Quick diagnosis
cd backend
node quickDiagnosis.js
```

### **Frontend Debug Tool:**
Open `frontend/debug.html` in your browser to test API calls directly.

## 🔍 **Troubleshooting**

### **Backend Issues:**

**404 Errors on API calls:**
1. Check if backend is running: `curl http://localhost:5000/api/health`
2. Verify port in frontend/.env: `VITE_API_URL=http://localhost:5000/api`
3. Restart backend: `cd backend && npm run dev`

**500 Errors:**
1. Check Supabase credentials in backend/.env
2. Verify database table exists (run backend/manualSetup.sql in Supabase)
3. Check backend console for error logs

**Port Issues:**
- Backend tries port 5000, then 5001, 5002, etc. if busy
- Update frontend/.env with correct port if needed

### **Frontend Issues:**

**Failed to fetch images:**
1. Check browser console for errors
2. Verify API URL in frontend/.env
3. Test API directly: open frontend/debug.html

**Upload failures:**
1. Check Google Drive folder is shared with service account
2. Verify Google API credentials in backend/.env
3. Check backend logs for specific errors

### **Database Issues:**

**Table doesn't exist:**
1. Go to Supabase dashboard
2. Run SQL from backend/manualSetup.sql
3. Create 'images' storage bucket

**Connection errors:**
1. Verify SUPABASE_URL and SUPABASE_SERVICE_KEY in backend/.env
2. Check Supabase project is active
3. Test connection: `cd backend && node testSupabaseConnection.js`

## 📊 **Expected Behavior**

### **Successful Startup:**
```
Backend: Server running on port 5000
Frontend: Local: http://localhost:5173/
```

### **API Health Check:**
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"OK","timestamp":"..."}
```

### **Gallery Test:**
```bash
curl http://localhost:5000/api/images
# Should return: {"success":true,"images":[...]}
```

## 🌐 **Application URLs**

- **Main App**: http://localhost:5173/
- **Gallery**: http://localhost:5173/gallery
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health
- **Debug Tool**: frontend/debug.html

## 🔑 **Environment Setup**

### **Required Files:**
- `backend/.env` - Backend configuration
- `frontend/.env` - Frontend configuration

### **Backend .env Template:**
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
GOOGLE_CLIENT_EMAIL=service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
```

### **Frontend .env Template:**
```env
VITE_API_URL=http://localhost:5000/api
```

## 🎯 **Success Indicators**

✅ **Backend Started:**
- Console shows "Server running on port 5000"
- Health endpoint responds: http://localhost:5000/api/health

✅ **Frontend Started:**
- Console shows "Local: http://localhost:5173/"
- App loads without errors

✅ **Database Connected:**
- Gallery loads images (even if empty)
- No "Failed to fetch" errors

✅ **APIs Working:**
- All endpoints return proper JSON responses
- No 404 or 500 errors in browser console

## 🚀 **Ready for Git Push**

Once all tests pass and the application runs successfully:

```bash
git add .
git commit -m "feat: Complete AI-powered image processing platform"
git push origin main
```