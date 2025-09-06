import React, { useState, useRef } from 'react';
import { CameraIcon, XMarkIcon } from './icons';

interface PhotoUploadProps {
  onPhotoSelect: (photo: string | null) => void;
  selectedPhoto: string | null;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ onPhotoSelect, selectedPhoto }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        // Remove the data:image/...;base64, prefix to get just the base64 data
        const base64Data = result.split(',')[1];
        onPhotoSelect(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleRemovePhoto = () => {
    onPhotoSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <h3 className="text-xl font-bold text-white mb-2 text-center bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text">
        📸 Upload Your Photo
      </h3>
      <p className="text-sm text-slate-400 text-center mb-6">
        Add a photo of yourself to be featured as the musician in your music video
      </p>
      
      {selectedPhoto ? (
        <div className="relative group">
          <div className="w-full h-56 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border-2 border-teal-400/50 shadow-xl relative">
            <img 
              src={`data:image/png;base64,${selectedPhoto}`}
              alt="Your photo"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          <button
            onClick={handleRemovePhoto}
            className="absolute top-3 right-3 p-2 bg-red-500/90 hover:bg-red-600 text-white rounded-full transition-all duration-300 backdrop-blur-sm shadow-lg hover:scale-110"
            aria-label="Remove photo"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
          <div className="mt-4 text-center">
            <p className="text-slate-300 font-medium">
              ✨ Great! You'll be featured as the musician in your fusion.
            </p>
          </div>
        </div>
      ) : (
        <div
          className={`w-full h-56 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group ${
            isDragOver 
              ? 'border-teal-400 bg-teal-400/10 scale-105' 
              : 'border-slate-600/50 hover:border-teal-400/70 hover:bg-slate-800/30 hover:scale-102'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleClick}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
              <CameraIcon className="w-8 h-8 text-teal-400" />
            </div>
            <p className="text-slate-200 font-semibold mb-2 text-lg">
              Drop your photo here or click to upload
            </p>
            <p className="text-slate-400 text-sm">
              JPG, PNG, or WebP (max 5MB)
            </p>
          </div>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
      />
      
      <p className="text-xs text-slate-500 text-center mt-3">
        Upload a photo of yourself to be featured as the musician playing your custom instrument!
      </p>
    </div>
  );
};

export default PhotoUpload;
