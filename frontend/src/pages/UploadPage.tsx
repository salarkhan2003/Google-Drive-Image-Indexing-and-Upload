import React from 'react';
import DriveUploader from '../components/DriveUploader';

const UploadPage: React.FC = () => {
  return (
    <div className="fade-in space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black text-glow bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
            AI-POWERED
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Image Processing Platform
          </h2>
        </div>
        
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Transform your Google Drive images with advanced AI analysis, 
          intelligent compression, and seamless cloud storage integration
        </p>

        {/* Stats */}
        <div className="flex justify-center space-x-8 mt-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">99.9%</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">50MB</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Max Size</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">∞</div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Images</div>
          </div>
        </div>
      </div>
      
      {/* Upload Component */}
      <div className="max-w-4xl mx-auto">
        <DriveUploader />
      </div>
      
      {/* How It Works Section */}
      <div className="max-w-6xl mx-auto">
        <div className="card card-glow">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">HOW IT WORKS</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 glow-effect">
                  <svg className="w-10 h-10 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400 text-gray-900 rounded-full flex items-center justify-center text-sm font-bold">
                  01
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">CONNECT & UPLOAD</h3>
              <p className="text-gray-300 leading-relaxed">
                Paste your Google Drive folder link and let our AI scan for images automatically
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 glow-effect">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  02
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI PROCESSING</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced compression, face detection, and metadata analysis powered by machine learning
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 glow-effect">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  03
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">SECURE STORAGE</h3>
              <p className="text-gray-300 leading-relaxed">
                Images stored securely in the cloud with instant access through our modern gallery interface
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold">🚀</div>
                <div className="text-sm text-gray-300">Lightning Fast</div>
              </div>
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold">🔒</div>
                <div className="text-sm text-gray-300">Secure Storage</div>
              </div>
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold">🤖</div>
                <div className="text-sm text-gray-300">AI Powered</div>
              </div>
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold">📱</div>
                <div className="text-sm text-gray-300">Responsive</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;