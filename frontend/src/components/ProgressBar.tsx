import React from 'react';

interface ProgressBarProps {
  progress: number;
  currentStep: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, currentStep }) => {
  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="relative">
        <div className="progress-bar">
          <div
            className="progress-fill glow-effect"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Progress Percentage */}
        <div className="absolute -top-8 right-0">
          <div className="bg-cyan-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">
            {progress}%
          </div>
        </div>
      </div>
      
      {/* Current Step */}
      <div className="flex items-center justify-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-wide">
            {currentStep}
          </span>
        </div>
      </div>
      
      {/* Processing Steps */}
      <div className="grid grid-cols-4 gap-2 text-xs">
        <div className={`text-center p-2 rounded ${progress >= 25 ? 'text-cyan-400' : 'text-gray-500'}`}>
          <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${progress >= 25 ? 'bg-cyan-400' : 'bg-gray-600'}`}></div>
          <span>Connect</span>
        </div>
        <div className={`text-center p-2 rounded ${progress >= 50 ? 'text-cyan-400' : 'text-gray-500'}`}>
          <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${progress >= 50 ? 'bg-cyan-400' : 'bg-gray-600'}`}></div>
          <span>Download</span>
        </div>
        <div className={`text-center p-2 rounded ${progress >= 75 ? 'text-cyan-400' : 'text-gray-500'}`}>
          <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${progress >= 75 ? 'bg-cyan-400' : 'bg-gray-600'}`}></div>
          <span>Process</span>
        </div>
        <div className={`text-center p-2 rounded ${progress >= 100 ? 'text-cyan-400' : 'text-gray-500'}`}>
          <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${progress >= 100 ? 'bg-cyan-400' : 'bg-gray-600'}`}></div>
          <span>Complete</span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;