import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import UploadPage from './pages/UploadPage';
import GalleryPage from './pages/GalleryPage';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background with gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0F2137] via-[#121212] to-[#0A0A0A] -z-10"></div>
      
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden -z-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <Header />
      
      <main className="flex-grow container mx-auto px-6 py-12 pt-24 relative z-10">
        <div className="fade-in">
          <Routes>
            <Route path="/" element={<UploadPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
          </Routes>
        </div>
      </main>
      
      <Footer />
      
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(18, 18, 18, 0.9)',
            color: '#FFFFFF',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: {
              primary: '#00F0FF',
              secondary: '#121212',
            },
          },
          error: {
            iconTheme: {
              primary: '#FF4444',
              secondary: '#121212',
            },
          },
        }}
      />
    </div>
  );
};

export default App;