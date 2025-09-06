import React, { useState } from 'react';
import type { Instrument, InstrumentCategory } from '@/lib/types';
import { INSTRUMENT_CATEGORIES } from '@/lib/constants';

interface InstrumentGridProps {
  instruments: Instrument[];
  onSelect: (instrument: Instrument) => void;
  selectedInstruments: Instrument[];
}

const InstrumentGrid: React.FC<InstrumentGridProps> = ({ instruments, onSelect, selectedInstruments }) => {
  const [activeCategory, setActiveCategory] = useState<InstrumentCategory>(INSTRUMENT_CATEGORIES[0]);
  const isSelectionFull = selectedInstruments.length >= 2;
  
  const categoryInstruments = instruments.filter(inst => inst.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-white/10 pb-6">
        {INSTRUMENT_CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 text-sm font-bold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-400 relative overflow-hidden group ${
              activeCategory === category
                ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/25'
                : 'text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 hover:border-slate-500'
            }`}
          >
            {activeCategory === category && (
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>
      
      {/* Instrument Grid for Active Tab */}
      <div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categoryInstruments.map((instrument) => {
            const isSelected = selectedInstruments.some(inst => inst.name === instrument.name);
            const isDisabled = isSelectionFull && !isSelected;

            return (
              <button
                key={instrument.name}
                onClick={() => onSelect(instrument)}
                disabled={isDisabled}
                className={`flex flex-col items-center justify-center p-3 aspect-square text-center rounded-xl group transition-all duration-300 transform focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-75 relative overflow-hidden ${
                  isSelected 
                    ? 'ring-4 ring-teal-400 bg-gradient-to-br from-teal-500/20 to-teal-600/20 shadow-lg shadow-teal-500/25' 
                    : 'ring-2 ring-transparent bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-sm'
                } ${isDisabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:scale-105 hover:-translate-y-1'}`}
                aria-pressed={isSelected}
                aria-label={instrument.name}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {instrument.imageUrl ? (
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-xl overflow-hidden mb-3 relative z-10 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={instrument.imageUrl} 
                      alt={instrument.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Hide the image and show emoji if image fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <span className="text-4xl sm:text-5xl hidden" role="img" aria-hidden="true">{instrument.emoji}</span>
                  </div>
                ) : (
                  <span className="text-4xl sm:text-5xl relative z-10 group-hover:scale-110 transition-transform duration-300" role="img" aria-hidden="true">{instrument.emoji}</span>
                )}
                <span className="font-bold text-white text-xs sm:text-sm truncate relative z-10">{instrument.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InstrumentGrid;