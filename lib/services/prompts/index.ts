import type { Sport } from '../../types';
import { getTeamSportPrompt } from './teamSports';
import { getSummerSportPrompt } from './summerSports';
import { getIndoorSportPrompt } from './indoorSports';
import { getCombatSportPrompt } from './combatSports';
import { getWaterSportPrompt } from './waterSports';
import { getWinterSportPrompt } from './winterSports';
import { getExtremeSportPrompt } from './extremeSports';

/**
 * Get sport-specific prompt based on sport category
 */
export const getSportPrompt = (sport: Sport, playerName?: string, jerseyNumber?: number, teamName?: string): string => {
  // Try each category's prompt function
  const promptFunctions = [
    getTeamSportPrompt,
    getSummerSportPrompt,
    getIndoorSportPrompt,
    getCombatSportPrompt,
    getWaterSportPrompt,
    getWinterSportPrompt,
    getExtremeSportPrompt
  ];

  for (const getPrompt of promptFunctions) {
    const prompt = getPrompt(sport, playerName, jerseyNumber, teamName);
    if (prompt) {
      return prompt;
    }
  }

  // Fallback for unknown sports
  const cardTitle = playerName && teamName && jerseyNumber 
    ? `${playerName} ${teamName} #${jerseyNumber}`
    : playerName && teamName 
    ? `${playerName} ${teamName}`
    : playerName 
    ? `${playerName}`
    : `${sport.name} Player`;
  
  return `Turn this into a ${sport.name} card titled "${cardTitle}". 
          The card frame needs to be inspired by space, high energy.
          Keep their face and personality exactly the same, but naturally adjust their pose to accommodate the sport.
          They should look comfortable and authentic while playing.
          Add appropriate ${sport.name} equipment in a natural position.
          Create a professional sports card design with dynamic lighting and energetic atmosphere.
          The card should have a premium, collectible appearance with space-themed elements.`;
};

// Re-export all individual prompt functions for direct use if needed
export {
  getTeamSportPrompt,
  getSummerSportPrompt,
  getIndoorSportPrompt,
  getCombatSportPrompt,
  getWaterSportPrompt,
  getWinterSportPrompt,
  getExtremeSportPrompt
};
