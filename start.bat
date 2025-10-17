@echo off
echo 🚀 Starting Image Indexer Application
echo ====================================
echo.

echo 📋 This will open two command windows:
echo    1. Backend server (port 5000)
echo    2. Frontend server (port 5173)
echo.

echo ⏳ Starting backend server...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo ⏳ Starting frontend server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ Both servers are starting...
echo 🌐 Frontend will be available at: http://localhost:5173/
echo 🔧 Backend API will be available at: http://localhost:5000/api
echo.
echo 💡 Keep both command windows open while using the app
echo 🛑 To stop: Close both command windows or press Ctrl+C in each
echo.
pause