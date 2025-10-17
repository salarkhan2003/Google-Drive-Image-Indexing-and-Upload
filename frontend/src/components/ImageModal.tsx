import React, { useState, useEffect } from 'react';
import { getImageMetadata } from '../services/api';
import { ImageData } from '../types';

interface ImageModalProps {
  image: ImageData;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  const [metadata, setMetadata] = useState(image.metadata);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        setLoading(true);
        const data = await getImageMetadata(image.id);
        setMetadata(data);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      } finally {
        setLoading(false);
      }
    };

    if (image.id && !image.id.startsWith('mock')) {
      fetchMetadata();
    }
  }, [image.id]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = image.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const faceCount = metadata?.estimatedFaceCount || metadata?.faceCount || 0;
  const uploadDate = image.uploadDate || metadata?.uploadDate || new Date().toISOString();
  const fileSize = metadata?.fileSize ? `${Math.round(metadata.fileSize / 1024)}KB` : 'Unknown';
  const imageType = metadata?.imageType || 'Image';
  const quality = metadata?.basicProperties?.estimatedQuality || 'Unknown';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border-glow">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-white truncate">{image.filename}</h2>
            <p className="text-gray-400 text-sm">AI Processed Image</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Content */}
        <div className="flex flex-col lg:flex-row overflow-y-auto flex-grow">
          {/* Image */}
          <div className="lg:w-2/3 p-6 flex items-center justify-center bg-black/20">
            <img 
              src={image.url} 
              alt={image.filename} 
              className="max-h-[60vh] max-w-full object-contain rounded-lg shadow-2xl"
            />
          </div>
          
          {/* Metadata */}
          <div className="lg:w-1/3 p-6 border-l border-gray-700 space-y-6">
            {/* Basic Info */}
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-4 uppercase tracking-wide">Image Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white font-medium">{imageType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Size:</span>
                  <span className="text-white font-medium">{fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Quality:</span>
                  <span className="text-white font-medium">{quality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Uploaded:</span>
                  <span className="text-white font-medium text-sm">
                    {new Date(uploadDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* AI Analysis */}
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-4 uppercase tracking-wide">AI Analysis</h3>
              
              {loading ? (
                <div className="text-center py-8">
                  <div className="spinner mx-auto mb-3"></div>
                  <p className="text-gray-400">Analyzing...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Face Detection */}
                  <div className="bg-glass border border-cyan-500/20 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">Face Detection</p>
                        <p className="text-gray-400 text-sm">
                          {faceCount > 0 ? `${faceCount} face(s) detected` : 'No faces detected'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Processing Status */}
                  <div className="bg-glass border border-green-500/20 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <div>
                        <p className="text-green-400 font-medium">Processing Complete</p>
                        <p className="text-gray-400 text-sm">AI analysis finished</p>
                      </div>
                    </div>
                  </div>

                  {/* Labels if available */}
                  {metadata?.labels && metadata.labels.length > 0 && (
                    <div>
                      <h4 className="text-white font-medium mb-2">Detected Labels</h4>
                      <div className="flex flex-wrap gap-2">
                        {metadata.labels.map((label, index) => (
                          <span 
                            key={index} 
                            className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/30"
                          >
                            {label.name} ({Math.round(label.confidence)}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="btn-primary w-full"
            >
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download Image</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;