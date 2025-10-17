import React, { useState } from 'react';
import { uploadFromDrive } from '../services/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ProgressBar from './ProgressBar';

const DriveUploader: React.FC = () => {
  const [driveLink, setDriveLink] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState<string>('');
  const navigate = useNavigate();

  const validateDriveLink = (link: string): boolean => {
    const driveLinkRegex = /^https:\/\/drive\.google\.com\/drive\/folders\/[a-zA-Z0-9_-]+/;
    return driveLinkRegex.test(link);
  };

  const handleUpload = async () => {
    if (!driveLink) {
      toast.error('Please enter a Google Drive folder link');
      return;
    }

    if (!validateDriveLink(driveLink)) {
      toast.error('Please enter a valid Google Drive folder link');
      return;
    }

    try {
      setIsUploading(true);
      setProgress(0);
      setCurrentStep('Initializing AI processing...');

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 5, 95));
      }, 500);

      const response = await uploadFromDrive(driveLink);
      
      clearInterval(progressInterval);
      setProgress(100);
      setCurrentStep('Upload completed successfully!');
      
      toast.success(`Successfully processed ${response.uploadedCount} images with AI!`);
      
      // Redirect to gallery after a short delay
      setTimeout(() => {
        navigate('/gallery');
      }, 2000);
    } catch (error) {
      setIsUploading(false);
      setProgress(0);
      setCurrentStep('');
      toast.error(error instanceof Error ? error.message : 'Upload failed');
    }
  };

  return (
    <div className="slide-up">
      <div className="card border-glow">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 glow-effect">
            <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            DRIVE CONNECTOR
          </h2>
          <p className="text-gray-300">
            Connect your Google Drive and let AI do the magic
          </p>
        </div>
        
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <label htmlFor="driveLink" className="block text-sm font-bold text-cyan-400 mb-3 uppercase tracking-wider">
              📁 Google Drive Folder URL
            </label>
            <div className="relative">
              <input
                type="text"
                id="driveLink"
                value={driveLink}
                onChange={(e) => setDriveLink(e.target.value)}
                placeholder="https://drive.google.com/drive/folders/your-folder-id"
                className="input-modern"
                disabled={isUploading}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
            </div>
            
            {/* Instructions */}
            <div className="mt-4 p-4 bg-glass border border-cyan-500/20 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 text-cyan-400 mt-0.5">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-sm text-gray-300">
                  <p className="font-medium text-cyan-400 mb-1">Quick Setup:</p>
                  <ul className="space-y-1 text-gray-400">
                    <li>• Paste any Google Drive folder link</li>
                    <li>• Folder should be publicly accessible or shared</li>
                    <li>• Supports .jpg, .png, .gif, .webp image formats</li>
                    <li>• AI will automatically process all images</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Progress Section */}
          {isUploading && (
            <div className="space-y-4">
              <ProgressBar progress={progress} currentStep={currentStep} />
              
              {/* Processing Animation */}
              <div className="flex items-center justify-center space-x-2">
                <div className="spinner"></div>
                <span className="text-cyan-400 font-medium">AI Processing in progress...</span>
              </div>
            </div>
          )}
          
          {/* Action Button */}
          <button
            onClick={handleUpload}
            disabled={isUploading}
            className={`w-full ${
              isUploading
                ? 'bg-gray-600 cursor-not-allowed opacity-50'
                : 'btn-primary hover:scale-105'
            } transition-all duration-300`}
          >
            {isUploading ? (
              <div className="flex items-center justify-center space-x-3">
                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                <span>PROCESSING...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>START AI PROCESSING</span>
              </div>
            )}
          </button>
          
          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700">
            <div className="text-center">
              <div className="text-cyan-400 text-2xl mb-1">🤖</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">AI Analysis</div>
            </div>
            <div className="text-center">
              <div className="text-cyan-400 text-2xl mb-1">⚡</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">Fast Process</div>
            </div>
            <div className="text-center">
              <div className="text-cyan-400 text-2xl mb-1">🔒</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">Secure</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriveUploader;