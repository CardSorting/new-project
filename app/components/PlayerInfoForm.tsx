import React, { useState, useEffect } from 'react';
import { Sport, Team } from '@/lib/types';
import { TEAMS } from '@/lib/constants/teams';

interface PlayerInfo {
  name: string;
  jerseyNumber?: number;
  teamName?: string;
}

interface PlayerInfoFormProps {
  selectedSport: Sport | null;
  onPlayerInfoChange: (playerInfo: PlayerInfo) => void;
  initialPlayerInfo?: PlayerInfo;
}

const PlayerInfoForm: React.FC<PlayerInfoFormProps> = ({
  selectedSport,
  onPlayerInfoChange,
  initialPlayerInfo = { name: '', jerseyNumber: undefined, teamName: '' }
}) => {
  const [playerInfo, setPlayerInfo] = useState<PlayerInfo>(initialPlayerInfo);
  const [availableTeams, setAvailableTeams] = useState<Team[]>([]);

  // Filter teams based on selected sport
  useEffect(() => {
    if (selectedSport) {
      const sportTeams = TEAMS.filter(team => 
        team.sport.toLowerCase() === selectedSport.name.toLowerCase()
      );
      setAvailableTeams(sportTeams);
    } else {
      setAvailableTeams([]);
    }
  }, [selectedSport]);

  // Update parent component when player info changes
  useEffect(() => {
    onPlayerInfoChange(playerInfo);
  }, [playerInfo, onPlayerInfoChange]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayerInfo(prev => ({ ...prev, name: e.target.value }));
  };

  const handleJerseyNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPlayerInfo(prev => ({ 
      ...prev, 
      jerseyNumber: value ? parseInt(value) : undefined 
    }));
  };

  const handleTeamChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPlayerInfo(prev => ({ ...prev, teamName: e.target.value || '' }));
  };

  const isFormValid = playerInfo.name.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-300 text-transparent bg-clip-text mb-4">
          🏆 Player Information
        </h2>
        <p className="text-slate-300 text-lg mb-2">
          Add your player details for a personalized sports card
        </p>
        <p className="text-slate-400 text-sm">
          This will create a card like "Michael Jordan Bulls #23"
        </p>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* Player Name */}
        <div className="space-y-2">
          <label htmlFor="playerName" className="block text-sm font-semibold text-teal-300">
            Player Name *
          </label>
          <input
            id="playerName"
            type="text"
            value={playerInfo.name}
            onChange={handleNameChange}
            placeholder="e.g., Michael Jordan"
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200"
          />
        </div>

        {/* Jersey Number */}
        <div className="space-y-2">
          <label htmlFor="jerseyNumber" className="block text-sm font-semibold text-purple-300">
            Jersey Number (Optional)
          </label>
          <input
            id="jerseyNumber"
            type="number"
            min="0"
            max="99"
            value={playerInfo.jerseyNumber || ''}
            onChange={handleJerseyNumberChange}
            placeholder="e.g., 23"
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-400 transition-all duration-200"
          />
        </div>

        {/* Team Selection */}
        {availableTeams.length > 0 && (
          <div className="space-y-2">
            <label htmlFor="team" className="block text-sm font-semibold text-sky-300">
              Team (Optional)
            </label>
            <select
              id="team"
              value={playerInfo.teamName || ''}
              onChange={handleTeamChange}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-400 transition-all duration-200"
            >
              <option value="">Select a team (optional)</option>
              {availableTeams.map((team) => (
                <option key={team.name} value={team.name}>
                  {team.name} {team.league && `(${team.league})`}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Preview */}
        {isFormValid && (
          <div className="mt-6 p-4 bg-gradient-to-r from-teal-500/10 to-purple-500/10 rounded-xl border border-teal-500/20">
            <h4 className="text-sm font-semibold text-teal-300 mb-2">Card Preview:</h4>
            <p className="text-slate-200 font-medium">
              {playerInfo.name}
              {playerInfo.teamName && ` ${playerInfo.teamName}`}
              {playerInfo.jerseyNumber && ` #${playerInfo.jerseyNumber}`}
            </p>
          </div>
        )}

        {/* Sport Info */}
        {selectedSport && (
          <div className="mt-6 p-4 bg-slate-800/30 rounded-xl border border-slate-600/50">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedSport.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-slate-300">{selectedSport.name}</p>
                <p className="text-xs text-slate-400">{selectedSport.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerInfoForm;
