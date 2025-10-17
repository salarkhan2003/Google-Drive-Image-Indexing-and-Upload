import React from 'react';
import ImageGallery from '../components/ImageGallery';

const GalleryPage: React.FC = () => {
  return (
    <div className="fade-in space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-glow bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            AI GALLERY
          </h1>
          <h2 className="text-2xl font-bold text-white">
            Your Processed Images
          </h2>
        </div>
        
        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Explore your images enhanced with AI analysis, metadata extraction, and intelligent processing
        </p>

        {/* Gallery Stats */}
        <div className="flex justify-center space-x-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">∞</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Images</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">AI</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Powered</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">HD</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Quality</div>
          </div>
        </div>
      </div>
      
      {/* Gallery Component */}
      <ImageGallery />
    </div>
  );
};

export default GalleryPage;