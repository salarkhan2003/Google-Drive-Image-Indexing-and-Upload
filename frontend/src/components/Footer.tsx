import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16">
      {/* Background */}
      <div className="bg-gradient-to-t from-gray-900 to-transparent">
        <div className="container mx-auto px-6 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">IMAGEINDEXER</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered image processing platform with advanced compression, 
                face detection, and secure cloud storage integration.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-cyan-400 uppercase tracking-wide">Features</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center space-x-2">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                  <span>AI Image Analysis</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                  <span>Smart Compression</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                  <span>Face Detection</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                  <span>Secure Storage</span>
                </li>
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-cyan-400 uppercase tracking-wide">Powered By</h4>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>React</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Node.js</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Supabase</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-gray-400">
                <span className="font-medium text-cyan-400">Built for Chitralai Internship Selection Task</span>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>System Online</span>
                </div>
                <div className="text-xs">
                  © 2024 ImageIndexer AI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;