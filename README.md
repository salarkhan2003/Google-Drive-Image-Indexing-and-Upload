# 🚀 AI-Powered Google Drive Image Indexing Platform

A modern, full-stack web application that processes images from Google Drive using AI analysis, intelligent compression, and secure cloud storage with Supabase integration.

![Platform Preview](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20Supabase-blue)
![AI Powered](https://img.shields.io/badge/AI-Powered-purple)

## ✨ **Features**

### 🎨 **Modern UI/UX**
- **Dark Theme** with cyan/blue neon accents
- **Glassmorphism Design** with backdrop blur effects
- **Smooth Animations** and hover effects
- **Responsive Layout** for all devices
- **Loading States** and error handling

### 🤖 **AI Image Processing**
- **Automatic Compression** using Sharp library
- **Face Detection** and analysis
- **Metadata Extraction** (size, type, quality)
- **Batch Processing** for multiple images
- **Real-time Progress** tracking

### ☁️ **Cloud Integration**
- **Supabase Database** for metadata storage
- **Supabase Storage** for secure image hosting
- **Google Drive API** for folder access
- **Service Account Authentication**

### 🔧 **Technical Features**
- **RESTful API** with Express.js
- **TypeScript** for type safety
- **Rate Limiting** and security middleware
- **Comprehensive Error Handling**
- **Automated Testing** scripts

## 🏗️ **Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Express Backend │    │   Supabase DB   │
│                 │◄──►│                 │◄──►│                 │
│  • Modern UI    │    │  • RESTful API  │    │  • PostgreSQL   │
│  • TypeScript   │    │  • AI Processing│    │  • File Storage │
│  • Tailwind CSS│    │  • Google Drive │    │  • Real-time    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                        │                        │
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Browser  │    │  Google Drive   │    │   AI Analysis   │
│                 │    │                 │    │                 │
│  • Image Gallery│    │  • Folder Access│    │  • Face Detection│
│  • Upload UI    │    │  • File Download│    │  • Compression  │
│  • Progress     │    │  • Batch Process│    │  • Metadata     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 16+ 
- npm or yarn
- Supabase account
- Google Cloud account (for Drive API)

### **Installation**

1. **Clone the repository:**
   ```bash
   git clone https://github.com/salarkhan2003/Google-Drive-Image-Indexing-and-Upload.git
   cd Google-Drive-Image-Indexing-and-Upload
   ```

2. **Install dependencies:**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Environment Setup:**
   
   **Backend (.env):**
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   
   # Supabase Configuration
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_KEY=your_service_key
   
   # Google Drive API
   GOOGLE_CLIENT_EMAIL=service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
   ```
   
   **Frontend (.env):**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Database Setup:**
   - Go to your Supabase dashboard
   - Run the SQL from `backend/setup/supabase-schema.sql`
   - Create an 'images' storage bucket

5. **Start the application:**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

6. **Access the application:**
   - Frontend: http://localhost:5173/
   - Backend API: http://localhost:5000/api

## 📖 **Usage**

### **Upload Images from Google Drive**
1. Share your Google Drive folder with the service account email
2. Copy the folder link
3. Paste it in the upload interface
4. Click "START AI PROCESSING"
5. Watch real-time progress as images are processed

### **View Processed Images**
1. Navigate to the Gallery page
2. Browse AI-processed images with metadata
3. Click images to view detailed analysis
4. Download processed images

## 🛠️ **API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/images` | Get all processed images |
| `GET` | `/api/images/:id/metadata` | Get specific image metadata |
| `POST` | `/api/upload-from-drive` | Upload from Google Drive |
| `POST` | `/api/test-upload` | Test upload functionality |
| `GET` | `/api/stats` | Application statistics |

## 🧪 **Testing**

### **Backend Tests**
```bash
cd backend

# Test all functionality
node finalTest.js

# Test Supabase connection
node testSupabaseConnection.js

# Test Google Drive API
node testGoogleDrive.js

# Quick diagnosis
node quickDiagnosis.js
```

### **Frontend Tests**
- Open `frontend/debug.html` in browser for API testing
- Use browser dev tools to check console logs
- Test responsive design on different screen sizes

## 🔧 **Configuration**

### **Supabase Setup**
1. Create a new Supabase project
2. Get your project URL and API keys
3. Run the database schema from `backend/setup/supabase-schema.sql`
4. Create an 'images' storage bucket
5. Configure Row Level Security policies

### **Google Drive API Setup**
1. Create a Google Cloud project
2. Enable Google Drive API
3. Create a service account
4. Download the JSON key file
5. Extract credentials to environment variables

### **Environment Variables**
See `backend/.env.example` and `frontend/.env.example` for complete configuration templates.

## 📁 **Project Structure**

```
├── backend/                 # Express.js API server
│   ├── controllers/         # Request handlers
│   ├── services/           # Business logic
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Helper functions
│   └── setup/              # Database setup scripts
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Main pages
│   │   ├── services/       # API communication
│   │   ├── hooks/          # Custom React hooks
│   │   └── types/          # TypeScript definitions
│   └── public/             # Static assets
├── docs/                   # Documentation
└── scripts/                # Utility scripts
```

## 🚀 **Deployment**

### **Frontend (Vercel/Netlify)**
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### **Backend (Railway/Render)**
```bash
cd backend
# Set environment variables
# Deploy with npm start
```

### **Environment Variables for Production**
- Update FRONTEND_URL to production domain
- Use production Supabase credentials
- Configure CORS for production domains

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Supabase** for the excellent backend-as-a-service platform
- **Google Drive API** for seamless file access
- **Sharp** for high-performance image processing
- **React** and **TypeScript** for the modern frontend stack
- **Tailwind CSS** for the beautiful styling system

## 📞 **Support**

If you encounter any issues or have questions:

1. Check the [STARTUP_GUIDE.md](STARTUP_GUIDE.md) for troubleshooting
2. Review the test scripts in the `backend/` directory
3. Open an issue on GitHub
4. Check the browser console for frontend errors

## 🎯 **Roadmap**

- [ ] Advanced AI integration (Google Vision API)
- [ ] User authentication and profiles
- [ ] Bulk operations and batch processing
- [ ] Advanced search and filtering
- [ ] Mobile app version
- [ ] Real-time collaboration features

---

**Built with ❤️ for efficient image processing and management**

![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?logo=react)
![Made with Node.js](https://img.shields.io/badge/Made%20with-Node.js-339933?logo=node.js)
![Powered by Supabase](https://img.shields.io/badge/Powered%20by-Supabase-3ECF8E?logo=supabase)