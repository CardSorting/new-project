'use client';

import React, { useState, useEffect } from 'react';
import type { SavedCombination, UsageStats } from '@/lib/types';

interface HistoryData {
  recentCombinations: SavedCombination[];
  usageStats: UsageStats[];
  totalCombinations: number;
}

const HistoryDisplay: React.FC = () => {
  const [historyData, setHistoryData] = useState<HistoryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (showHistory) {
      fetchHistory();
    }
  }, [showHistory]);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/history');
      if (response.ok) {
        const data = await response.json();
        setHistoryData(data);
      }
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!showHistory) {
    return (
      <div className="mt-8 text-center">
        <button
          onClick={() => setShowHistory(true)}
          className="px-6 py-3 font-medium text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors border border-slate-600 hover:border-slate-500"
        >
          📊 View History & Stats
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="mt-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
        <div className="text-center text-slate-400">Loading history...</div>
      </div>
    );
  }

  if (!historyData) {
    return (
      <div className="mt-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
        <div className="text-center text-red-400">Failed to load history</div>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Stats Summary */}
      <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-200">📊 Statistics</h3>
          <button
            onClick={() => setShowHistory(false)}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ✕ Close
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-700/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-teal-400">{historyData.totalCombinations}</div>
            <div className="text-slate-400">Total Combinations</div>
          </div>
          <div className="bg-slate-700/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-purple-400">{historyData.usageStats.length}</div>
            <div className="text-slate-400">Different Instruments Used</div>
          </div>
          <div className="bg-slate-700/50 p-4 rounded-xl">
            <div className="text-2xl font-bold text-sky-400">
              {historyData.usageStats[0]?.instrument_name || 'N/A'}
            </div>
            <div className="text-slate-400">Most Popular Instrument</div>
          </div>
        </div>
      </div>

      {/* Recent Combinations */}
      {historyData.recentCombinations.length > 0 && (
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-xl font-bold text-slate-200 mb-4">🕒 Recent Combinations</h3>
          <div className="space-y-3">
            {historyData.recentCombinations.slice(0, 5).map((combo) => (
              <div key={combo.id} className="flex items-center gap-4 p-3 bg-slate-700/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{combo.instrument1_emoji}</span>
                  <span className="font-medium">{combo.instrument1_name}</span>
                  {combo.instrument2_name !== 'Music Video' && (
                    <>
                      <span className="text-slate-400">+</span>
                      <span className="text-2xl">{combo.instrument2_emoji}</span>
                      <span className="font-medium">{combo.instrument2_name}</span>
                    </>
                  )}
                </div>
                <div className="flex-1"></div>
                <div className="flex items-center gap-2">
                  {combo.generated_video && (
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                      🎬 Video
                    </span>
                  )}
                  <div className="text-xs text-slate-400">
                    {new Date(combo.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage Stats */}
      {historyData.usageStats.length > 0 && (
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-xl font-bold text-slate-200 mb-4">🎯 Most Used Instruments</h3>
          <div className="space-y-2">
            {historyData.usageStats.slice(0, 5).map((stat, index) => (
              <div key={stat.id} className="flex items-center gap-4 p-2">
                <div className="text-slate-400 w-8">#{index + 1}</div>
                <div className="flex-1">{stat.instrument_name}</div>
                <div className="text-teal-400 font-medium">{stat.usage_count} times</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryDisplay;