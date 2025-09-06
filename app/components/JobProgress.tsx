import React from 'react';

interface JobProgressProps {
  progress: {
    jobId: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    message: string;
    result?: any;
    error?: string;
  };
}

const JobProgress: React.FC<JobProgressProps> = ({ progress }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-400';
      case 'processing': return 'text-blue-400';
      case 'completed': return 'text-green-400';
      case 'failed': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'processing': return '⚙️';
      case 'completed': return '✅';
      case 'failed': return '❌';
      default: return '📋';
    }
  };

  return (
    <div className="mt-8 animate-fade-in bg-slate-900/50 p-6 sm:p-8 rounded-xl border border-blue-500/30">
      <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-300 to-purple-400 text-transparent bg-clip-text">
        Generating Your Sports Video
      </h2>
      
      <div className="flex flex-col gap-6 items-center text-center">
        {/* Status */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getStatusIcon(progress.status)}</span>
          <span className={`text-lg font-semibold ${getStatusColor(progress.status)}`}>
            {progress.status.charAt(0).toUpperCase() + progress.status.slice(1)}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Progress</span>
            <span>{progress.progress}%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Message */}
        <div className="text-slate-300 max-w-lg">
          {progress.message}
        </div>

        {/* Job ID */}
        <div className="text-xs text-slate-500 font-mono">
          Job ID: {progress.jobId}
        </div>

        {/* Error Message */}
        {progress.error && (
          <div className="text-red-400 bg-red-900/50 p-3 rounded-lg max-w-lg">
            {progress.error}
          </div>
        )}

        {/* Processing Steps */}
        {progress.status === 'processing' && (
          <div className="w-full max-w-md space-y-2">
            <div className="text-sm text-slate-400 mb-3">Processing Steps:</div>
            <div className="space-y-2">
              <div className={`flex items-center gap-2 text-sm ${progress.progress >= 20 ? 'text-green-400' : 'text-slate-500'}`}>
                <span>{progress.progress >= 20 ? '✅' : '⏳'}</span>
                <span>Generate Sports Card</span>
              </div>
              <div className={`flex items-center gap-2 text-sm ${progress.progress >= 60 ? 'text-green-400' : 'text-slate-500'}`}>
                <span>{progress.progress >= 60 ? '✅' : '⏳'}</span>
                <span>Create Video</span>
              </div>
              <div className={`flex items-center gap-2 text-sm ${progress.progress >= 90 ? 'text-green-400' : 'text-slate-500'}`}>
                <span>{progress.progress >= 90 ? '✅' : '⏳'}</span>
                <span>Add Sound Effects</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobProgress;
