import React from 'react';
import { Instrument, GeneratedResult } from '@/lib/types';
import { INSTRUMENTS } from '@/lib/constants';
import InstrumentGrid from './InstrumentGrid';
import SelectionDisplay from './SelectionDisplay';
import PhotoUpload from './PhotoUpload';
import ResultDisplay from './ResultDisplay';
import JobProgress from './JobProgress';
import Loader from './Loader';
import { SparklesIcon, ArrowLeftIcon, ArrowRightIcon, CheckIcon, ShuffleIcon } from './icons';

interface StepperProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  selectedInstrument: Instrument | null;
  onSelectInstrument: (instrument: Instrument) => void;
  userPhoto: string | null;
  onPhotoSelect: (photo: string | null) => void;
  generatedResult: GeneratedResult | null;
  onGenerateThumbnail: () => void;
  onGenerateVideo: () => void;
  isLoading: boolean;
  error: string | null;
  jobProgress: any;
  canGenerateThumbnail: boolean;
  canGenerateVideo: boolean;
  isGeneratingVideo: boolean;
  onRandomizeInstrument?: () => void;
}

const Stepper: React.FC<StepperProps> = ({
  currentStep,
  onStepChange,
  selectedInstrument,
  onSelectInstrument,
  userPhoto,
  onPhotoSelect,
  generatedResult,
  onGenerateThumbnail,
  onGenerateVideo,
  isLoading,
  error,
  jobProgress,
  canGenerateThumbnail,
  canGenerateVideo,
  isGeneratingVideo,
  onRandomizeInstrument,
}) => {
  const steps = [
    {
      id: 1,
      title: "Select Instrument",
      icon: "🎵",
      description: "Choose your instrument"
    },
    {
      id: 2,
      title: "Upload Photo",
      icon: "📸",
      description: "Add your photo"
    },
    {
      id: 3,
      title: "Generate Thumbnail",
      icon: "🎨",
      description: "Create preview image"
    },
    {
      id: 4,
      title: "Generate Video",
      icon: "🎬",
      description: "Make it move!"
    },
    {
      id: 5,
      title: "Complete!",
      icon: "✨",
      description: "Your video is ready"
    }
  ];

  const canGoToStep = (step: number) => {
    switch (step) {
      case 1: return true;
      case 2: return selectedInstrument !== null;
      case 3: return selectedInstrument !== null && userPhoto !== null;
      case 4: return generatedResult !== null;
      case 5: return generatedResult?.videoUrl !== undefined;
      default: return false;
    }
  };

  const canGoNext = () => {
    switch (currentStep) {
      case 1: return selectedInstrument !== null;
      case 2: return userPhoto !== null;
      case 3: return generatedResult !== null;
      case 4: return generatedResult?.videoUrl !== undefined;
      default: return false;
    }
  };

  const canGoPrevious = () => {
    return currentStep > 1;
  };

  const handleNext = () => {
    if (canGoNext() && currentStep < 5) {
      onStepChange(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (canGoPrevious()) {
      onStepChange(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
                🎵 Choose Your Instrument
              </h2>
              <p className="text-slate-300 text-lg mb-2">
                Select an instrument to see yourself playing in your music video
              </p>
              <p className="text-slate-400 text-sm">
                Click on any instrument below to get started
              </p>
            </div>
            
            <SelectionDisplay instrument={selectedInstrument} />
            
            <div className="flex flex-col items-center gap-4">
              <InstrumentGrid 
                instruments={INSTRUMENTS}
                onSelect={onSelectInstrument}
                selectedInstruments={selectedInstrument ? [selectedInstrument] : []}
              />
              
              {onRandomizeInstrument && (
                <button
                  onClick={onRandomizeInstrument}
                  disabled={isLoading}
                  className={`px-6 py-3 font-semibold rounded-xl transition-all duration-300 ease-in-out flex items-center gap-2 relative overflow-hidden group ${
                    isLoading
                      ? "bg-slate-600/50 text-slate-400 cursor-not-allowed"
                      : "text-purple-300 hover:text-white bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/50 hover:border-purple-400 backdrop-blur-sm transform hover:scale-105"
                  }`}
                >
                  <ShuffleIcon className="w-5 h-5" />
                  Randomize Instrument
                </button>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
                📸 Upload Your Photo
              </h2>
              <p className="text-slate-300 text-lg mb-2">
                Add a photo of yourself to be featured as the musician
              </p>
              <p className="text-slate-400 text-sm">
                This will be used to create your personalized music video
              </p>
            </div>
            
            <PhotoUpload 
              onPhotoSelect={onPhotoSelect}
              selectedPhoto={userPhoto}
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
                🎨 Create Your Thumbnail
              </h2>
              <p className="text-slate-300 text-lg mb-2">
                AI will create a preview image of you playing the {selectedInstrument?.name}
              </p>
              <p className="text-slate-400 text-sm">
                This is the first step in creating your music video
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-6">
              <div className="flex items-center gap-6 p-6 bg-slate-800/30 rounded-2xl border border-slate-600/50">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full mb-3 flex items-center justify-center mx-auto">
                    {selectedInstrument?.emoji && (
                      <span className="text-3xl">{selectedInstrument.emoji}</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-teal-300">{selectedInstrument?.name}</p>
                </div>
                <div className="text-2xl text-slate-400">+</div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full mb-3 flex items-center justify-center mx-auto overflow-hidden">
                    {userPhoto ? (
                      <img 
                        src={`data:image/png;base64,${userPhoto}`}
                        alt="Your photo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl">👤</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-purple-300">Your Photo</p>
                </div>
                <div className="text-2xl text-slate-400">=</div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-full mb-3 flex items-center justify-center mx-auto">
                    <SparklesIcon className="w-8 h-8 text-teal-400" />
                  </div>
                  <p className="text-sm font-semibold text-slate-300">AI Magic</p>
                </div>
              </div>
              
              <button 
                onClick={onGenerateThumbnail}
                disabled={!canGenerateThumbnail}
                className={`px-12 py-4 text-lg font-bold rounded-2xl transition-all duration-300 ease-in-out flex items-center gap-3 relative overflow-hidden group ${
                  canGenerateThumbnail 
                    ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-white shadow-xl hover:shadow-teal-500/30 transform hover:scale-105 hover:-translate-y-1' 
                    : 'bg-slate-600/50 text-slate-400 cursor-not-allowed'
                }`}
              >
                {canGenerateThumbnail && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}
                <SparklesIcon className="w-6 h-6 relative z-10" />
                <span className="relative z-10">Create Music Video Thumbnail</span>
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
                🎬 Generate Animated Video
              </h2>
              <p className="text-slate-300 text-lg mb-2">
                Transform your thumbnail into a dynamic music video
              </p>
              <p className="text-slate-400 text-sm">
                AI will add motion and bring your music video to life
              </p>
            </div>
            
            {generatedResult && (
              <ResultDisplay 
                result={generatedResult} 
                onGenerateVideo={onGenerateVideo}
                canGenerateVideo={canGenerateVideo}
                isGeneratingVideo={isGeneratingVideo}
              />
            )}
          </div>
        );

      case 5:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
                ✨ Your Music Video is Ready!
              </h2>
              <p className="text-slate-300 text-lg mb-2">
                Congratulations! Your AI-generated music video is complete
              </p>
              <p className="text-slate-400 text-sm">
                You can now watch and share your personalized music video
              </p>
            </div>
            
            {generatedResult && (
              <ResultDisplay 
                result={generatedResult} 
                onGenerateVideo={onGenerateVideo}
                canGenerateVideo={canGenerateVideo}
                isGeneratingVideo={isGeneratingVideo}
              />
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Step Progress Indicator */}
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-2">
            Create Your Music Video
          </h3>
          <p className="text-slate-400 text-sm">
            Step {currentStep} of {steps.length} • {steps[currentStep - 1]?.title}
          </p>
        </div>
        
        <div className="relative">
          {/* Progress Bar Background */}
          <div className="absolute top-6 left-0 right-0 h-1 bg-slate-700/50 rounded-full"></div>
          
          {/* Progress Bar Fill */}
          <div 
            className="absolute top-6 left-0 h-1 bg-gradient-to-r from-teal-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          
          <div className="flex items-center justify-between relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center relative group">
                <button
                  onClick={() => canGoToStep(step.id) && onStepChange(step.id)}
                  disabled={!canGoToStep(step.id)}
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 relative ${
                    currentStep === step.id
                      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-xl shadow-teal-500/30 scale-110 ring-4 ring-teal-500/20'
                      : currentStep > step.id
                        ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/25 scale-105'
                        : canGoToStep(step.id)
                          ? 'bg-slate-700/50 text-slate-300 border-2 border-slate-600 hover:border-teal-400 hover:bg-slate-600/50 hover:scale-105'
                          : 'bg-slate-700/30 text-slate-500 border-2 border-slate-700 cursor-not-allowed'
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckIcon className="w-7 h-7" />
                  ) : (
                    <span className="text-2xl">{step.icon}</span>
                  )}
                  
                  {/* Step Number Badge */}
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                    currentStep >= step.id
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-600 text-slate-300'
                  }`}>
                    {step.id}
                  </div>
                </button>
                
                <div className="mt-4 text-center max-w-24">
                  <p className={`text-sm font-bold ${
                    currentStep >= step.id ? 'text-teal-300' : 'text-slate-400'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 leading-tight">
                    {step.description}
                  </p>
                </div>
                
                {/* Tooltip on hover */}
                {canGoToStep(step.id) && (
                  <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20">
                    {currentStep > step.id ? 'Completed' : currentStep === step.id ? 'Current Step' : 'Click to go to this step'}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Current Step Description */}
        <div className="mt-8 text-center">
          <div className="bg-gradient-to-r from-teal-500/10 to-purple-500/10 rounded-xl p-4 border border-teal-500/20">
            <p className="text-slate-300 font-medium">
              {currentStep === 1 && "Choose an instrument to see yourself playing in your music video"}
              {currentStep === 2 && "Upload a photo of yourself to be featured as the musician"}
              {currentStep === 3 && "AI will create a preview image combining your photo with the selected instrument"}
              {currentStep === 4 && "Transform your thumbnail into a dynamic music video with AI animation"}
              {currentStep === 5 && "Your personalized music video is ready to watch and share!"}
            </p>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-purple-500/5 rounded-3xl"></div>
        <div className="relative z-10">
          {renderStepContent()}
          
          {/* Loading and Error States */}
          {isLoading && !jobProgress && <Loader />}
          {jobProgress && <JobProgress progress={jobProgress} />}
          {error && <p className="text-center text-red-400 mt-6 bg-red-900/50 p-4 rounded-lg">{error}</p>}
        </div>
      </div>

      {/* Enhanced Navigation */}
      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={!canGoPrevious()}
            className={`px-8 py-4 font-bold rounded-xl transition-all duration-300 ease-in-out flex items-center gap-3 ${
              canGoPrevious()
                ? 'text-slate-200 hover:text-white bg-slate-700/40 hover:bg-slate-600/60 border border-slate-600/50 hover:border-slate-500 backdrop-blur-sm transform hover:scale-105 shadow-lg'
                : 'text-slate-500 bg-slate-700/20 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <ArrowLeftIcon className="w-6 h-6" />
            <span>Previous</span>
          </button>

          <div className="text-center flex-1 mx-8">
            <div className="bg-gradient-to-r from-teal-500/10 to-purple-500/10 rounded-xl p-4 border border-teal-500/20">
              <p className="text-lg font-bold text-slate-200 mb-1">
                {steps[currentStep - 1]?.title}
              </p>
              <p className="text-sm text-slate-400">
                Step {currentStep} of {steps.length}
              </p>
              <div className="mt-2 w-full bg-slate-700/50 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-purple-500 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={!canGoNext() || currentStep === 5}
            className={`px-8 py-4 font-bold rounded-xl transition-all duration-300 ease-in-out flex items-center gap-3 ${
              canGoNext() && currentStep < 5
                ? 'text-white bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 shadow-xl hover:shadow-teal-500/30 transform hover:scale-105'
                : currentStep === 5
                  ? 'text-white bg-gradient-to-r from-green-500 to-green-600 shadow-xl shadow-green-500/30'
                  : 'text-slate-500 bg-slate-700/20 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <span>
              {currentStep === 5 ? 'Complete!' : 'Next'}
            </span>
            {currentStep < 5 && <ArrowRightIcon className="w-6 h-6" />}
            {currentStep === 5 && <CheckIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Stepper;
