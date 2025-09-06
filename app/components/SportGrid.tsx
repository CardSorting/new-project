import React, { useState } from 'react';
import type { Sport, SportCategory } from '@/lib/types';
import { SPORT_CATEGORIES } from '@/lib/constants/sports';

interface SportGridProps {
  sports: Sport[];
  onSelect: (sport: Sport) => void;
  selectedSports: Sport[];
}

const SportGrid: React.FC<SportGridProps> = ({ sports, onSelect, selectedSports }) => {
  const [activeCategory, setActiveCategory] = useState<SportCategory>(SPORT_CATEGORIES[0]);
  const isSelectionFull = selectedSports.length >= 2;
  
  const categorySports = sports.filter(sport => sport.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-b border-white/10 pb-6">
        {SPORT_CATEGORIES.map(category => (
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
      
      {/* Sport Grid for Active Tab */}
      <div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {categorySports.map((sport) => {
            const isSelected = selectedSports.some(selected => selected.name === sport.name);
            const isDisabled = isSelectionFull && !isSelected;
            
            return (
              <button
                key={sport.name}
                onClick={() => onSelect(sport)}
                disabled={isDisabled}
                className={`group relative p-4 rounded-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-400 ${
                  isSelected
                    ? 'bg-gradient-to-br from-teal-500/20 to-purple-500/20 border-2 border-teal-400 shadow-lg shadow-teal-500/25'
                    : isDisabled
                    ? 'bg-slate-800/30 border-2 border-slate-600/30 opacity-50 cursor-not-allowed'
                    : 'bg-slate-800/50 border-2 border-slate-600/50 hover:bg-slate-700/50 hover:border-slate-500 backdrop-blur-sm'
                }`}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-br from-teal-400 to-purple-400 shadow-lg'
                      : 'bg-slate-700/50 group-hover:bg-slate-600/50'
                  }`}>
                    <span role="img" aria-label={sport.name}>{sport.emoji}</span>
                  </div>
                  <span className={`text-xs font-semibold text-center leading-tight transition-colors duration-300 ${
                    isSelected
                      ? 'text-teal-300'
                      : isDisabled
                      ? 'text-slate-500'
                      : 'text-slate-300 group-hover:text-white'
                  }`}>
                    {sport.name}
                  </span>
                </div>
                
                {/* Selection indicator */}
                {isSelected && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-teal-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        {categorySports.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No sports found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SportGrid;
