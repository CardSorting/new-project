import React from 'react';
import type { GeneratedResult } from '@/lib/types';
import { VideoCameraIcon, SparklesIcon } from './icons';

interface ResultDisplayProps {
  result: GeneratedResult;
  onGenerateVideo?: () => void;
  canGenerateVideo?: boolean;
  isGeneratingVideo?: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onGenerateVideo, canGenerateVideo, isGeneratingVideo }) => {
  const parts = result.text?.split('\n').filter(p => p.trim() !== '') || [];
  const title = parts[0] || "Your Music Video";
  const description = parts.slice(1).join('\n');

  return (
    <div className="mt-8 animate-fade-in bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-teal-300 to-sky-400 text-transparent bg-clip-text">
            {result.videoUrl ? "🎬 Your Music Video is Ready!" : "🎨 Thumbnail Created Successfully!"}
        </h2>
        <p className="text-center text-slate-400 mb-6">
          {result.videoUrl 
            ? "Your AI-generated music video is complete and ready to watch!"
            : "Your music video thumbnail has been created. Generate the animated video below to bring it to life!"
          }
        </p>
      <div className="flex flex-col gap-6 items-center text-center">
        {/* Show video if available, otherwise show thumbnail */}
        {result.videoUrl ? (
            <div className="w-full max-w-2xl space-y-4 animate-fade-in">
                <h4 className="text-xl font-bold text-white">Your Music Video</h4>
                <video 
                    src={result.videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full rounded-lg shadow-2xl shadow-sky-500/30" 
                />
            </div>
        ) : (
            <div className="w-full max-w-md space-y-4">
                <img 
                    src={result.image} 
                    alt="Music Video Thumbnail" 
                    className="w-full rounded-lg shadow-2xl shadow-teal-500/30"
                />
                {!result.videoUrl && onGenerateVideo && (
                  <div className="w-full space-y-3">
                    <button 
                      onClick={onGenerateVideo}
                      disabled={!canGenerateVideo || isGeneratingVideo}
                      className={`w-full px-8 py-4 font-bold rounded-xl transition-all duration-300 ease-in-out flex items-center justify-center gap-3 relative overflow-hidden group ${
                        canGenerateVideo && !isGeneratingVideo
                          ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white shadow-xl hover:shadow-purple-500/30 transform hover:scale-105' 
                          : 'bg-slate-600/50 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {canGenerateVideo && !isGeneratingVideo && (
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      )}
                      <SparklesIcon className="w-6 h-6 relative z-10" />
                      <span className="relative z-10">
                        {isGeneratingVideo ? 'Creating Animated Video...' : 'Generate Animated Video'}
                      </span>
                    </button>
                    <p className="text-xs text-slate-500 text-center">
                      This will transform your thumbnail into a dynamic music video with AI animation
                    </p>
                  </div>
                )}
                {result.videoUrl && (
                  <p className="text-green-400 text-sm text-center">✅ Video generated successfully!</p>
                )}
            </div>
        )}

        <div className="w-full max-w-xl">
          <h3 className="text-3xl font-bold mb-3 text-white">{title.replace('**Video Title:**', '').trim()}</h3>
          <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;