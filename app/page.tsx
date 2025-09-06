'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Instrument, GeneratedResult } from '@/lib/types';
import { INSTRUMENTS } from '@/lib/constants';
import Stepper from './components/Stepper';
import HistoryDisplay from './components/HistoryDisplay';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);
  const [generatedResult, setGeneratedResult] = useState<GeneratedResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);
  const [jobProgress, setJobProgress] = useState<any>(null);
  const [currentCombinationId, setCurrentCombinationId] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Load persisted state on component mount
  useEffect(() => {
    const loadPersistedState = () => {
      try {
        const persistedCombinationId = localStorage.getItem('currentCombinationId');
        const persistedJobId = localStorage.getItem('currentJobId');
        const persistedStep = localStorage.getItem('currentStep');
        const persistedResult = localStorage.getItem('generatedResult');
        
        if (persistedCombinationId) {
          setCurrentCombinationId(parseInt(persistedCombinationId));
        }
        
        if (persistedStep) {
          setCurrentStep(parseInt(persistedStep));
        }
        
        if (persistedResult) {
          setGeneratedResult(JSON.parse(persistedResult));
        }
        
        if (persistedJobId) {
          setCurrentJobId(persistedJobId);
          setIsLoading(true);
        }
      } catch (error) {
        console.error('Error loading persisted state:', error);
      }
    };

    loadPersistedState();
  }, []);

  // Check for existing jobs on component mount
  useEffect(() => {
    const checkExistingJobs = async () => {
      try {
        // Check if there are any active jobs for the current combination
        if (currentCombinationId) {
          const response = await fetch(`/api/jobs?combinationId=${currentCombinationId}`);
          if (response.ok) {
            const jobs = await response.json();
            const activeJob = jobs.find((job: any) => 
              job.status === 'pending' || job.status === 'processing'
            );
            
            if (activeJob) {
              console.log('Found existing active job:', activeJob.id);
              setCurrentJobId(activeJob.id);
              setIsLoading(true);
              setCurrentStep(4); // Go to video generation step
            }
          }
        }
      } catch (error) {
        console.error('Error checking existing jobs:', error);
      }
    };

    checkExistingJobs();
  }, [currentCombinationId]);

  // Poll for job progress
  useEffect(() => {
    if (!currentJobId) return;

    const pollJob = async () => {
      try {
        const response = await fetch(`/api/jobs/${currentJobId}`);
        if (response.ok) {
          const progress = await response.json();
          setJobProgress(progress);
          
          if (progress.status === 'completed' && progress.result) {
            setGeneratedResult(prev => prev ? {
              ...prev,
              videoUrl: progress.result.videoUrl,
            } : null);
            setIsLoading(false);
            setCurrentJobId(null);
            // Auto-advance to final step
            setCurrentStep(5);
          } else if (progress.status === 'failed') {
            setError(progress.error || 'Video generation failed');
            setIsLoading(false);
            setCurrentJobId(null);
          }
        }
      } catch (error) {
        console.error('Error polling job:', error);
      }
    };

    const interval = setInterval(pollJob, 2000); // Poll every 2 seconds
    return () => clearInterval(interval);
  }, [currentJobId, generatedResult?.image, userPhoto]);

  const handleSelectInstrument = (instrument: Instrument) => {
    if (isLoading) return;
    
    if (instrument.name === selectedInstrument?.name) {
      setSelectedInstrument(null);
      return;
    }

    setSelectedInstrument(instrument);
    // Auto-advance to next step if we're on step 1
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  };

  // Persist state changes to localStorage
  useEffect(() => {
    if (currentCombinationId) {
      localStorage.setItem('currentCombinationId', currentCombinationId.toString());
    } else {
      localStorage.removeItem('currentCombinationId');
    }
  }, [currentCombinationId]);

  useEffect(() => {
    if (currentJobId) {
      localStorage.setItem('currentJobId', currentJobId);
    } else {
      localStorage.removeItem('currentJobId');
    }
  }, [currentJobId]);

  useEffect(() => {
    localStorage.setItem('currentStep', currentStep.toString());
  }, [currentStep]);

  useEffect(() => {
    if (generatedResult) {
      localStorage.setItem('generatedResult', JSON.stringify(generatedResult));
    } else {
      localStorage.removeItem('generatedResult');
    }
  }, [generatedResult]);

  const handleReset = () => {
    setSelectedInstrument(null);
    setGeneratedResult(null);
    setError(null);
    setIsLoading(false);
    setUserPhoto(null);
    setCurrentJobId(null);
    setJobProgress(null);
    setCurrentCombinationId(null);
    setCurrentStep(1);
    
    // Clear localStorage
    localStorage.removeItem('currentCombinationId');
    localStorage.removeItem('currentJobId');
    localStorage.removeItem('currentStep');
    localStorage.removeItem('generatedResult');
  };

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };

  const handlePhotoSelect = (photo: string | null) => {
    setUserPhoto(photo);
    // Auto-advance to next step if we're on step 2 and photo is uploaded
    if (currentStep === 2 && photo) {
      setCurrentStep(3);
    }
  };

  const handleRandomize = () => {
    if (isLoading) return;
    
    // Get a random instrument
    const shuffledInstruments = [...INSTRUMENTS].sort(() => Math.random() - 0.5);
    const randomInstrument = shuffledInstruments[0];
    
    setSelectedInstrument(randomInstrument);
    setGeneratedResult(null);
    setError(null);
    
    // Auto-advance to next step if we're on step 1
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  };

  const handleGenerateThumbnail = useCallback(async () => {
    if (!selectedInstrument) {
      setError("Please select an instrument to create a music video.");
      return;
    }

    if (!userPhoto) {
      setError("Please upload a photo to create your music video.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedResult(null);
    setJobProgress(null);

    try {
      const response = await fetch('/api/combinations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          instrument: selectedInstrument,
          userPhoto: userPhoto,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create music video thumbnail');
      }

      const result = await response.json();
      
      // Set result with thumbnail
      setGeneratedResult({
        image: result.image,
        text: result.text,
        userPhoto: result.userPhoto,
        videoUrl: undefined,
      });
      
      // Store combination ID for video generation
      setCurrentCombinationId(result.id);
      setIsLoading(false);
      // Auto-advance to next step
      setCurrentStep(4);
    } catch (err) {
      console.error(err);
      setError("Failed to create your music video thumbnail. The AI might be resting. Please try again later.");
      setIsLoading(false);
    }
  }, [selectedInstrument, userPhoto]);

  const handleGenerateVideo = useCallback(async () => {
    if (!currentCombinationId || !generatedResult) {
      setError("Please generate a thumbnail first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setJobProgress(null);

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          combinationId: currentCombinationId,
          imageUrl: generatedResult.image,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate video');
      }

      const result = await response.json();
      
      // Start tracking the video generation job
      setCurrentJobId(result.jobId);
    } catch (err) {
      console.error(err);
      setError("Failed to generate video. Please try again later.");
      setIsLoading(false);
    }
  }, [currentCombinationId, generatedResult]);

  const canGenerateThumbnail = selectedInstrument && userPhoto && !isLoading;
  const canGenerateVideo = currentCombinationId && generatedResult && !isLoading && !generatedResult.videoUrl;

  // Determine current step for progress indicator (removed - using state instead)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <SparklesIcon className="w-10 h-10 text-teal-400 animate-pulse" />
              <div className="absolute inset-0 w-10 h-10 bg-teal-400 rounded-full opacity-20 animate-ping"></div>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-teal-300 via-purple-300 to-sky-400 text-transparent bg-clip-text animate-pulse">
              Music Video Generator AI
            </h1>
          </div>
          <p className="mt-6 text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Upload your photo, select an instrument, and watch AI create an amazing music video thumbnail of you performing!
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
            <span>Powered by advanced AI technology</span>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
        </header>

        <main>
          <Stepper
            currentStep={currentStep}
            onStepChange={handleStepChange}
            selectedInstrument={selectedInstrument}
            onSelectInstrument={handleSelectInstrument}
            userPhoto={userPhoto}
            onPhotoSelect={handlePhotoSelect}
            generatedResult={generatedResult}
            onGenerateThumbnail={handleGenerateThumbnail}
            onGenerateVideo={handleGenerateVideo}
            isLoading={isLoading}
            error={error}
            jobProgress={jobProgress}
            canGenerateThumbnail={Boolean(canGenerateThumbnail)}
            canGenerateVideo={Boolean(canGenerateVideo)}
            isGeneratingVideo={Boolean(isLoading && currentJobId !== null)}
            onRandomizeInstrument={handleRandomize}
          />
        </main>

        <HistoryDisplay />
        
        <footer className="text-center mt-16 relative z-10">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <p className="text-slate-300 text-sm">
              <span className="inline-flex items-center gap-2">
                <SparklesIcon className="w-4 h-4 text-teal-400" />
                Powered by FAL AI
              </span>
              <span className="mx-2 text-slate-500">•</span>
              <span>Created with passion by a world-class React engineer</span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;