import React from 'react';
import type { Instrument } from '@/lib/types';
import { PlusIcon } from './icons';

interface SelectionDisplayProps {
  instrument: Instrument | null;
}

const InstrumentCard: React.FC<{ instrument: Instrument | null }> = ({ instrument }) => (
  <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-sm rounded-2xl p-6 h-56 border-2 border-dashed border-slate-600/50 relative overflow-hidden group">
    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    {instrument ? (
      <>
        <div className="w-28 h-28 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full mb-4 flex items-center justify-center overflow-hidden shadow-xl relative z-10 group-hover:scale-110 transition-transform duration-300">
          {instrument.imageUrl ? (
            <>
              <img 
                src={instrument.imageUrl} 
                alt={instrument.name}
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  // Hide the image and show emoji if image fails to load
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="text-5xl hidden" role="img" aria-label={instrument.name}>{instrument.emoji}</span>
            </>
          ) : (
            <span className="text-5xl" role="img" aria-label={instrument.name}>{instrument.emoji}</span>
          )}
        </div>
        <p className="font-bold text-center text-lg bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text relative z-10">{instrument.name}</p>
      </>
    ) : (
      <div className="text-center text-slate-400 relative z-10">
        <div className="w-28 h-28 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full mb-4 flex items-center justify-center shadow-xl">
            <span className="text-4xl">?</span>
        </div>
        <p className="font-semibold text-lg">Select an Instrument</p>
      </div>
    )}
  </div>
);

const SelectionDisplay: React.FC<SelectionDisplayProps> = ({ instrument }) => {
  return (
    <div className="flex items-center justify-center">
      <InstrumentCard instrument={instrument} />
    </div>
  );
};

export default SelectionDisplay;