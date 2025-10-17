import React, { useState } from 'react';
import { ImageData } from '../types';

interface ImageCardProps {
  image: ImageData;
  onClick: () => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format upload date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get metadata info
  const metadata = image.metadata || {};
  const faceCount = metadata.estimatedFaceCount || metadata.faceCount || 0;
  const fileSize = metadata.fileSize ? `${Math.round(metadata.fileSize / 1024)}KB` : 'Unknown';
  const imageType = metadata.imageType || 'Image';

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div
      className="image-card cursor-pointer group"
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-2xl">
        {/* Loading placeholder */}
        {!imageLoaded && !imageError && (
          <div className="w-full h-48 bg-gray-700 animate-pulse flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Error placeholder */}
        {imageError && (
          <div className="w-full h-48 bg-gray-800 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs">Failed to load</p>
            </div>
          </div>
        )}

        {/* Actual image */}
        <img
          src={image.url}
          alt={image.filename}
          className={`w-full h-48 object-cover transition-all duration-500 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* AI Badge */}
        <div className="absolute top-3 left-3">
          <div className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            <span>AI</span>
          </div>
        </div>

        {/* Face Count */}
        {faceCount > 0 && (
          <div className="absolute top-3 right-3">
            <div className="bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>{faceCount}</span>
            </div>
          </div>
        )}

        {/* View Button */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-cyan-400 text-gray-900 p-2 rounded-full hover:bg-cyan-300 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div>
          <h3 className="font-bold text-white truncate text-sm group-hover:text-cyan-400 transition-colors">
            {image.filename}
          </h3>
          <p className="text-xs text-gray-400">
            {formatDate(image.uploadDate || new Date().toISOString())}
          </p>
        </div>

        {/* Metadata Tags */}
        <div className="flex flex-wrap gap-1">
          <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-1 rounded-full border border-cyan-500/30">
            {imageType}
          </span>
          <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/30">
            {fileSize}
          </span>
          {metadata.basicProperties?.estimatedQuality && (
            <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded-full border border-purple-500/30">
              {metadata.basicProperties.estimatedQuality}
            </span>
          )}
        </div>

        {/* AI Analysis Status */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1 text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>AI Processed</span>
          </div>
          <div className="text-gray-400">
            ID: {image.id.split('-')[0]}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;