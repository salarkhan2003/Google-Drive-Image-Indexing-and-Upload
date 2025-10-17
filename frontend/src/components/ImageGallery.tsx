import React, { useState } from 'react';
import useImages from '../hooks/useImages';
import ImageCard from './ImageCard';
import ImageModal from './ImageModal';
import { ImageData } from '../types';

const ImageGallery: React.FC = () => {
  const { images, loading, error } = useImages();
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Loading Header */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3">
            <div className="spinner"></div>
            <span className="text-cyan-400 font-medium text-lg">Loading AI Gallery...</span>
          </div>
        </div>
        
        {/* Loading Grid */}
        <div className="grid-modern">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="card animate-pulse">
              <div className="bg-gray-700 h-48 w-full rounded-lg mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                <div className="flex space-x-2">
                  <div className="h-6 bg-gray-700 rounded-full w-16"></div>
                  <div className="h-6 bg-gray-700 rounded-full w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card border-red-500/30 text-center">
        <div className="space-y-4">
          <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-red-400 mb-2">Error Loading Gallery</h3>
            <p className="text-gray-300">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="btn-secondary"
          >
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="card card-glow text-center">
        <div className="space-y-6">
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl flex items-center justify-center mx-auto glow-effect">
            <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">Gallery Empty</h3>
            <p className="text-gray-300 text-lg">
              No AI-processed images yet. Upload from Google Drive to see them here!
            </p>
          </div>
          
          <div className="flex justify-center">
            <a href="/" className="btn-primary">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <span>Start Uploading</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Gallery Stats */}
      <div className="card bg-glass border-cyan-500/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Gallery</h3>
              <p className="text-gray-400 text-sm">{images.length} processed images</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <div className="text-center">
              <div className="text-cyan-400 font-bold">{images.length}</div>
              <div className="text-gray-400">Images</div>
            </div>
            <div className="text-center">
              <div className="text-cyan-400 font-bold">AI</div>
              <div className="text-gray-400">Analyzed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid-modern">
        {images.map((image) => (
          <ImageCard 
            key={image.id} 
            image={image} 
            onClick={() => setSelectedImage(image)} 
          />
        ))}
      </div>
      
      {selectedImage && (
        <ImageModal 
          image={selectedImage} 
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
};

export default ImageGallery;